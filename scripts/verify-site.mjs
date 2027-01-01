#!/usr/bin/env node
// Browser verification for the Oct 2026 redesign:
// harness (Selenium/Chrome + axe + CDP, now served by scripts/serve-static.mjs because the Vercel
// adapter has no `astro preview`), same budgets (15 KB gzip JS,
// 2 same-origin woff2 + 1 embedded display face, all three preloaded, no underline, no overflow, no CLS from fonts), with the
// preview-era assertions replaced by the redesign's invariants:
//   - current public routes plus 404, real SEO head, noindex ONLY on /thanks/ + 404
//   - light default (no OS drift), header toggle → dark, accessible label and pressed state, persists across reload
//   - native cursor only
//   - shell on every page (grain/progress), reduced motion honoured, mobile drawer at 375
//   - blog layer + topic filters, 3-step contact form (steps and validation; the final send is not exercised)
//   - keyboard: skip link, toggle via Enter, FAQ via Space; axe wcag2a/aa/21aa/22aa clean
//   - reduced motion and no-JS at 375 and 1440: pinned scenes in flow, every screenshot/panel/stamp/loop link
//     reachable, LVS original before/after artwork stays reachable
//   - INP from Event Timing entries for real clicks and keys, under 100 ms
// Usage: node scripts/verify-site.mjs [--mode quick|full] [--base http://host]
import fs from 'node:fs/promises';
import { privacyApproved, termsApproved } from '../src/data/legal.ts';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import {build} from 'esbuild';
// selenium-webdriver, axe-core and chromedriver are NOT root dependencies: they arrive through @axe-core/cli.
// Resolve them from there so the retained package-lock.json is untouched.
import { createRequire } from 'node:module';
const requireFromAxe = createRequire(path.join(process.cwd(), 'node_modules/@axe-core/cli/package.json'));
const { Builder, By, Key, logging } = requireFromAxe('selenium-webdriver');
const chrome = requireFromAxe('selenium-webdriver/chrome.js');
const axeMinPath = requireFromAxe.resolve('axe-core/axe.min.js');

const args = process.argv.slice(2);
const option = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const mode = option('--mode', 'quick'); assert.ok(['quick', 'full'].includes(mode), 'mode must be quick or full');
const root = process.cwd(); const out = path.join(root, '.scratch/verify-site');
// Bundle the canonical registry for Node's extension/JSON import rules. Do not
// maintain a second service/case/category/location inventory in the verifier.
const registry = await build({entryPoints:[path.join(root,'src/data/site.ts')],bundle:true,platform:'node',format:'esm',write:false,logLevel:'silent'});
const {routes:siteRoutes,posts,services,noindexPaths} = await import('data:text/javascript;base64,'+Buffer.from(registry.outputFiles[0].text).toString('base64'));
const slugs = services.map(s=>s.slug);
const routes = siteRoutes.map(r=>[r.path,r.template]);
const NOINDEX = new Set([...noindexPaths,...siteRoutes.filter(r=>r.noindex).map(r=>r.path)]);
const samples = mode === 'full' ? [...new Map(routes.map((r) => [r[1], r])).values()] : [['/', 'home'], ['/services/seo/', 'service'], ['/work/las-vegas-safety/', 'case'], ['/contact/', 'contact'], ['/blog/', 'blog'], ['/blog/google-search-console-the-operators-guide/', 'article'], ['/blog/ga4-ecommerce-event-validation/', 'article'], ['/blog/ai-competitor-research-prompts/', 'article'], ['/blog/meta-ads-basics/', 'article'], ...routes.filter(([,template])=>template==='author')];
if(args.includes('--inventory-only')){console.log(JSON.stringify({routes,samples,noindex:[...NOINDEX]}));process.exit(0);}
const JS_BUDGET = 15 * 1024;
const SNOW = 'rgb(245, 246, 247)', NEAR_BLACK = 'rgb(10, 10, 11)';
const base = option('--base', 'http://127.0.0.1:4329');
const result = { mode, base, startedAt: new Date().toISOString(), routes: [], axe: [], states: [], screenshots: [], failures: [] };
const check = (ok, m) => { if (!ok) result.failures.push(m); };
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => (e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : ENTITIES[e.toLowerCase()] ?? m));
const save = (n, v) => fs.writeFile(path.join(out, n), JSON.stringify(v, null, 2) + '\n');
let server, driver;
// ChromeDriver must match the installed Chrome (the npm chromedriver package tracks the newest Chrome for Testing,
// so a local Chrome one major behind fails with SessionNotCreatedError). Order: CHROMEDRIVER_PATH, the CI runner's
// paired driver ($CHROMEWEBDRIVER), a driver matched to the local Chrome major installed once with
// @puppeteer/browsers into node_modules/.cache, and the npm package only as a last resort.
const matchedDriver = () => {
  if (process.env.CHROMEDRIVER_PATH) return process.env.CHROMEDRIVER_PATH;
  if (process.env.CHROMEWEBDRIVER) return path.join(process.env.CHROMEWEBDRIVER, 'chromedriver');
  for (const bin of ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'google-chrome', 'google-chrome-stable', 'chromium']) {
    if (bin.startsWith('/') && !existsSync(bin)) continue;
    let major; try { major = execFileSync(bin, ['--version'], { encoding: 'utf8' }).match(/(\d+)\.\d+\.\d+\.\d+/)?.[1]; } catch { continue; }
    if (!major) continue;
    const r = spawnSync('npx', ['--no-install', '@puppeteer/browsers', 'install', 'chromedriver@' + major, '--path', path.join(root, 'node_modules', '.cache', 'zinc-chromedriver')], { cwd: root, encoding: 'utf8' });
    const last = (r.stdout || '').trim().split('\n').filter(Boolean).pop() || '';
    const driver = last ? path.resolve(root, last.split(' ').slice(1).join(' ')) : '';
    if (r.status === 0 && driver && existsSync(driver)) return driver;
    break;
  }
  return path.join(path.dirname(requireFromAxe.resolve('chromedriver/package.json')), 'lib/chromedriver/chromedriver');
};
// In-page probes. reach(): scroll only the window, as a user would, and require each element inside the viewport
// and top-most at its centre (an overflow:hidden track never scrolls). baState(): which image shows on each side.
const HOME_TARGETS = [
  ['work specialty', '.home-lane-directory a', 'h3', 3],
  ['featured case', '#work .project .meta h3 a', null, 4],
  ['U.S. Oil destination', '#uso + .meta + .project-links a', null, 2],
  ['service link', '#services .service-directory a', null, slugs.length],
];
const REACH = `const [sel, inner] = arguments; const out = [];
  for (const el of document.querySelectorAll(sel)) { const rail=el.closest('.case-slider .uso-track'); if(rail){rail.style.scrollSnapType='none';rail.scrollLeft=el.offsetLeft-parseFloat(getComputedStyle(rail).paddingLeft);} for (let k = 0; k < 3; k++) { const q = el.getBoundingClientRect(); scrollTo({ top: scrollY + q.top + q.height / 2 - innerHeight / 2, behavior: 'instant' }); }
    const r = el.getBoundingClientRect(); const t = (inner && el.querySelector(inner)) || el; const tr = t.getBoundingClientRect();
    const hit = document.elementFromPoint(Math.min(Math.max(tr.left + tr.width / 2, 1), innerWidth - 2), Math.min(Math.max(tr.top + Math.min(tr.height / 2, 40), 1), innerHeight - 2));
    out.push({ ok: r.width > 0 && r.left >= -1 && r.right <= innerWidth + 1 && !!hit && el.contains(hit), l: Math.round(r.left), at: hit && String(hit.className || hit.tagName).slice(0, 30) }); }
  return out;`;
const reachAll = async (tag) => {
  for (const [name, sel, inner] of [['original case artwork', '.lvs-case .compare-grid figure,.lvs-case .device-board,.lvs-case .footer-board', 'img']]) { const r = await driver.executeScript(REACH, sel, inner); check(r.length > 0 && r.every((x) => x.ok), tag + ' ' + name + 's unreachable: ' + JSON.stringify(r.filter((x) => !x.ok))); }
};
const viewport = (w) => driver.sendAndGetDevToolsCommand('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 2, mobile: w < 700 });
const settle = () => driver.executeAsyncScript('const done=arguments[arguments.length-1];document.fonts.ready.then(()=>Promise.all(Array.from(document.images).map(i=>{i.loading="eager";return i.decode().catch(()=>{})}))).then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))).then(()=>Promise.all(document.getAnimations().filter(a=>a instanceof CSSTransition).map(a=>a.finished.catch(()=>{})))).then(()=>done())');
// axe audits the finished page: reveal and scroll-in states (rv, rv-stag, stamps, typed lines) are transient motion,
// so they are set to their end state and their transitions awaited before the audit.
const finish = () => driver.executeAsyncScript('const done=arguments[arguments.length-1];document.querySelectorAll(".rv,.rv-stag,.stamp,.commit li,.hero").forEach(e=>e.classList.add("in"));const wait=()=>Promise.all(document.getAnimations().filter(a=>a instanceof CSSTransition).map(a=>a.finished.catch(()=>{})));requestAnimationFrame(()=>requestAnimationFrame(()=>wait().then(()=>done())));');
const load = async (route, w = 1440) => { await viewport(w); await driver.get(base + route); await settle(); };
const observe = () => driver.executeScript(function () {
  const vis = (el) => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
  const anchors = Array.from(document.querySelectorAll('a')).filter(vis);
  const cur = document.getElementById('zsCur');
  return {
    h1: !!document.querySelector('h1'), text: document.body.innerText,
    underlines: anchors.filter((a) => !a.href.startsWith('mailto:') && getComputedStyle(a).textDecorationLine !== 'none').length,
    overflow: document.documentElement.scrollWidth > innerWidth + 1,
    bg: getComputedStyle(document.body).backgroundColor, theme: document.documentElement.getAttribute('data-theme'),
    toggleLabel: document.querySelector('#themeToggle')?.getAttribute('aria-label'),
    togglePressed: document.querySelector('#themeToggle')?.getAttribute('aria-pressed'),
    hasCursorDot: !!cur, hasGrain: !!document.querySelector('.zs-grain'), hasProg: !!document.getElementById('zsProg'),
    mnavVisible: !!document.querySelector('.mnav') && getComputedStyle(document.querySelector('.mnav')).display !== 'none',
    menuToggleVisible: !!document.getElementById('mobileMenuToggle') && vis(document.getElementById('mobileMenuToggle')),
    nlinksVisible: !!document.querySelector('.nlinks') && getComputedStyle(document.querySelector('.nlinks')).display !== 'none',
    images: Array.from(document.images).filter(vis).map((i) => ({ src: i.currentSrc, ok: i.naturalWidth > 0, reserved: i.hasAttribute('width') && i.hasAttribute('height') })),
    animated: Array.from(document.querySelectorAll('*')).filter((el) => { const s = getComputedStyle(el); return s.animationName !== 'none' && parseFloat(s.animationDuration) > 0.05; }).length,
  };
});
const capture = async (name, always = false) => { if (mode !== 'full' && !always) return; const shot = await driver.sendAndGetDevToolsCommand('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }); await fs.writeFile(path.join(out, 'screenshots', name + '.png'), Buffer.from(shot.data, 'base64')); result.screenshots.push(name); };

try {
  await fs.mkdir(path.join(out, 'screenshots'), { recursive: true });
  if (!args.includes('--base')) { server = spawn(process.execPath, ['scripts/serve-static.mjs', '--port', '4329'], { cwd: root, stdio: 'ignore' }); for (let i = 0; i < 80; i++) { try { if ((await fetch(base)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 150)); } }

  // ---- 1. every route: status, head, body, links, fonts, JS budget ----
  const htmlMap = new Map();
  const articlePreviews = new Set();
  for (const [route, template] of [...routes, ['/not-a-real-page/', '404']]) {
    const res = await fetch(base + route); const html = await res.text();
    check(res.status === (template === '404' ? 404 : 200), route + ' status ' + res.status);
    const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] || '';
    check(/noindex/.test(robots) === (NOINDEX.has(route) || template === '404'), route + ' robots: ' + (robots || 'indexable'));
    check(/<link rel="canonical" href="https:\/\/www\.zincdigital\.co\//.test(html), route + ' canonical');
    check(/<script type="application\/ld\+json">/.test(html), route + ' JSON-LD');
    const socialImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1] || '';
    if (template === 'article') {
      const validImage = /^https:\/\/www\.zincdigital\.co\/_astro\/[^/?]+\.webp(?:\?dpl=[A-Za-z0-9_-]+)?$/.test(socialImage);
      check(validImage && !articlePreviews.has(socialImage), route + ' unique article og:image');
      articlePreviews.add(socialImage);
      if (validImage) {
        const imageResponse = await fetch(base + new URL(socialImage).pathname);
        check(imageResponse.ok && /image\/webp/.test(imageResponse.headers.get('content-type') || ''), route + ' social image response');
      }
    } else {
      const validImage=/^https:\/\/www\.zincdigital\.co\/(?:_astro\/[^/?]+\.(?:webp|png|jpe?g)|og\/[a-z-]+\.png)(?:\?dpl=[A-Za-z0-9_-]+)?$/.test(socialImage);
      check(validImage,route+' og:image');
      if(route==='/')check(/\/_astro\/zinc-badge\.[^/?]+\.webp(?:\?|$)/.test(socialImage), 'homepage keeps the approved machine-head social image');
      if(validImage){const imageResponse=await fetch(base+new URL(socialImage).pathname);check(imageResponse.ok&&/^image\//.test(imageResponse.headers.get('content-type')||''),route+' social image response');}
    }
    const main = decode(html.replace(/<script\b[\s\S]*?<\/script\s*>|<style\b[\s\S]*?<\/style\s*>/gi, ' ').match(/<main[\s\S]*<\/main>/)?.[0].replace(/<\/?(?:a|strong|em|b|i|span|code|abbr)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' ') || '').replace(/\s+/g, ' ');
    // Privacy and Terms render no legal body until the owner's approved text is in src/data/legal.ts (R2.6).
    const legalPending = (template === 'privacy' && !privacyApproved.sections.length) || (template === 'terms' && !termsApproved.sections.length);
    if (!legalPending) check(main.length > (['thanks', '404'].includes(template) ? 100 : 300), route + ' body chars ' + main.length);
    check(!/\[(RECEIPT|OWNER CONFIRM|LOGO PENDING|PHOTO PENDING)/.test(main) && !/\.dc\.html|#\//.test(html.match(/href="[^"]+"/g)?.join(' ') || ''), route + ' placeholder or design-preview link');
    const post = posts.find((p) => route === '/blog/' + p.slug + '/');
    const comparisonIndex = post?.slug === 'how-long-seo-actually-takes' ? post.blocks.findIndex(b => b.runs?.map(r => r.text).join('') === 'Question · If The Answer Is No · Likely Bottleneck') : -1;
    const comparisonBlocks = comparisonIndex >= 0 ? post.blocks.slice(comparisonIndex, comparisonIndex + 9) : [];
    if (comparisonBlocks.length) {
      const table = html.match(/class="p-comparison"[^>]*>[\s\S]*?<table\b[^>]*>([\s\S]*?)<\/table>/)?.[1] || '';
      const cells = [...table.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map(m => decode(m[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim());
      const expected = comparisonBlocks.flatMap(b => b.runs.map(r => r.text).join('').split(' · ').map(t => t.replace(/\s+/g, ' ').trim()));
      check(JSON.stringify(cells) === JSON.stringify(expected), route + ' comparison table must preserve every source cell in order');
    }
    if (post) for (const b of post.blocks.filter(b => !comparisonBlocks.includes(b))) for (const runs of b.items || [b.runs || []]) { const t = runs.map((r) => r.text).join('').trim(); if (t) check(main.includes(t.replace(/\s+/g, ' ')), route + ' source text missing: ' + t.slice(0, 50)); }
    const scripts = new Map(); for (const m of html.matchAll(/<script[^>]+src="([^"]+)"/g)) { const u = new URL(m[1], base).href; if (!scripts.has(u)) { const r = await fetch(u); check(r.ok, route + ' script ' + r.status); scripts.set(u, await r.text()); } }
    const inline = Array.from(html.matchAll(/<script(?![^>]*src=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g), (m) => m[1]).join('\n');
    const gz = [...scripts.values()].reduce((n, b) => n + gzipSync(b).length, 0) + (inline ? gzipSync(inline).length : 0);
    check(gz <= JS_BUDGET, route + ' JS gzip ' + gz + ' > ' + JS_BUDGET);
    const woff2 = new Set(Array.from(html.matchAll(/url\("([^"]+\.woff2(?:\?[^"]*)?)"\)/g), (m) => m[1]));
    const fontPreloads = [...html.matchAll(/<link[^>]+rel="preload"[^>]+as="font"[^>]*>/g)].map((m) => m[0].match(/href="([^"]+)"/)?.[1]);
    const embedded = [...html.matchAll(/url\("data:font\/woff2;base64,([^"\)]+)"\)/g)];
    check(woff2.size === 2 && embedded.length === 1 && Buffer.from(embedded[0][1], 'base64').toString('ascii',0,4) === 'wOF2' && fontPreloads.length === 3 && new Set(fontPreloads).size === 3 && [...woff2].every((src) => fontPreloads.includes(src)) && fontPreloads.includes("data:font/woff2;base64," + embedded[0]?.[1]), route + ' must embed the display face and preload all three font faces');
    htmlMap.set(route, { html, links: Array.from(html.matchAll(/href="([^"]+)"/g), (m) => m[1]), ids: Array.from(html.matchAll(/\bid="([^"]+)"/g), (m) => m[1]) });
    result.routes.push({ route, template, status: res.status, bodyChars: main.length, jsGzip: gz });
  }
  const seen = new Set();
  for (const [route, d] of htmlMap) for (const href of d.links) { const u = new URL(href, base + route); if (u.pathname === route && u.hash) { check(d.ids.includes(u.hash.slice(1)), route + ' missing fragment ' + href); continue; } if (u.origin !== new URL(base).origin || seen.has(u.pathname + u.hash)) continue; seen.add(u.pathname + u.hash); if (u.pathname.startsWith('/api/') || u.pathname.startsWith('/admin/')) continue; const r = await fetch(new URL(u.pathname, base), { redirect: 'manual' }).catch(() => null); const ok = r && (r.ok || (u.pathname === '/work/summit-marine/' && r.status === 301)); check(ok, route + ' broken link ' + href + ' (' + (r && r.status) + ')'); if (u.hash && htmlMap.get(u.pathname)) check(htmlMap.get(u.pathname).ids.includes(u.hash.slice(1)), route + ' missing fragment ' + href); }
  for (const p of ['/work/summit-marine/', '/work/summit-marine']) { const r = await fetch(base + p, { redirect: 'manual' }); check(r.status === 301 && new URL(r.headers.get('location') || '', base).pathname === '/work/summit-marine-development/', p + ' should 301 in one hop to /work/summit-marine-development/ (got ' + r.status + ' ' + r.headers.get('location') + ')'); }
  check((await fetch(base + '/sitemap.xml')).ok && (await fetch(base + '/robots.txt')).ok, 'sitemap/robots');

  // ---- 2. browser ----
  const opts = new chrome.Options().addArguments('--headless=new', '--no-first-run', '--disable-background-networking', '--user-data-dir=' + path.join(out, 'profile'));
  if (process.env.CHROME_NO_SANDBOX === '1') opts.addArguments('--no-sandbox'); // for hosts that already sandbox the process
  const prefs = new logging.Preferences(); prefs.setLevel(logging.Type.PERFORMANCE, logging.Level.ALL); opts.setLoggingPrefs(prefs);
  const driverPath = matchedDriver(); result.chromedriver = driverPath;
  driver = await new Builder().forBrowser('chrome').setChromeOptions(opts).setChromeService(new chrome.ServiceBuilder(driverPath)).build();
  // Reset only this test origin's persisted theme in the dedicated test profile.
  await driver.sendAndGetDevToolsCommand('Storage.clearDataForOrigin', { origin: new URL(base).origin, storageTypes: 'local_storage' });
  const axeSrc = await fs.readFile(axeMinPath, 'utf8');
  for (const [route, template] of samples) for (const w of mode === 'full' ? [1440, 375] : [375, 1440]) {
    await load(route, w); const o = await observe();
    check(o.h1 && !o.overflow, route + '@' + w + ' overflow/h1'); check(o.underlines === 0, route + '@' + w + ' underlines ' + o.underlines);
    check(o.bg === SNOW && o.theme === 'light' && o.toggleLabel === 'Switch to dark appearance' && o.togglePressed === 'false', route + '@' + w + ' default theme/label: ' + o.theme + ' / ' + o.toggleLabel);
    check(!o.hasCursorDot && o.hasGrain && o.hasProg, route + '@' + w + ' shell (cursor dot=' + o.hasCursorDot + ')');
    check(w < 900 ? o.menuToggleVisible && !o.mnavVisible && !o.nlinksVisible : !o.menuToggleVisible && !o.mnavVisible && o.nlinksVisible, route + '@' + w + ' navigation');
    check(o.images.every((i) => i.ok && i.reserved), route + '@' + w + ' images: ' + JSON.stringify(o.images.filter((i) => !i.ok || !i.reserved).map((i) => i.src)));
    if(template === 'article') {
      const reading = await driver.executeScript('return {sources:document.querySelector("[data-article-sources]")?.querySelectorAll("a").length||0,illustrations:document.querySelectorAll("[data-article-illustration]").length,targets:[...document.querySelectorAll(".p-article-nav a")].every(a=>document.getElementById(a.hash.slice(1))),author:!!document.querySelector("[data-author-card]"),share:document.querySelector("[data-share-url]")?.dataset.shareUrl}');
      check(reading.sources>0 && reading.illustrations===1 && reading.targets && reading.author && reading.share==='https://www.zincdigital.co'+route, route+' reading aids and canonical share URL');
    }
    await finish(); await driver.executeScript(axeSrc); const audit = await driver.executeAsyncScript('const d=arguments[arguments.length-1];axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}}).then(r=>d({violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))}))');
    result.axe.push({ route, w, ...audit }); check(audit.violations.length === 0, route + '@' + w + ' axe ' + JSON.stringify(audit.violations));
    await capture((route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replaceAll('/', '--')) + '--' + w + '--light');
    // theme: OS dark must NOT change anything; the toggle must.
    await driver.sendAndGetDevToolsCommand('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] }); check((await observe()).bg === SNOW, route + ' OS dark drift'); await driver.sendAndGetDevToolsCommand('Emulation.setEmulatedMedia', { features: [] });
    if (template === 'home' || template === 'service') {
      await driver.findElement(By.id('themeToggle')).click(); const d = await observe(); check(d.theme === 'dark' && d.bg === NEAR_BLACK && d.toggleLabel === 'Switch to light appearance' && d.togglePressed === 'true', route + ' toggle → dark'); await capture((route === '/' ? 'home' : 'service') + '--' + w + '--dark');
      await driver.navigate().refresh(); await settle(); check((await observe()).theme === 'dark', route + ' dark persists across reload');
      await finish(); await driver.executeScript(axeSrc); const dark = await driver.executeAsyncScript('const d=arguments[arguments.length-1];axe.run(document,{runOnly:{type:"tag",values:["wcag2aa"]}}).then(r=>d(r.violations.map(v=>v.id)))'); check(dark.length === 0, route + ' dark-mode axe ' + dark.join(','));
      await driver.findElement(By.id('themeToggle')).click(); check((await observe()).theme === 'light', route + ' toggle → light');
    }
  }
  // keyboard: skip link + Enter on toggle
  await load('/services/seo/', 1440);
  await driver.actions().sendKeys(Key.TAB).perform(); check(await driver.executeScript('return document.activeElement.classList.contains("skip-link")'), 'first Tab lands on skip link');
  await driver.executeScript('document.getElementById("themeToggle").focus()'); await driver.actions().sendKeys(Key.ENTER).perform(); check((await observe()).theme === 'dark', 'Enter toggles theme'); await driver.actions().sendKeys(Key.ENTER).perform();
  const openMenu = async () => { await driver.findElement(By.id('mobileMenuToggle')).click(); await driver.wait(() => driver.executeScript('return document.getElementById("mobileMenu").dataset.visible === "true"'), 1500); await settle(); };
  for (const [route,width] of [['/',375],['/',1440],['/work/',1440],['/work/build/',1440],['/work/demand/',1440],['/work/intelligence/',1440]]) {
    await load(route,width);
    const mobile=width<=900;
    if(mobile) await openMenu();
    const id=mobile?'mobileServiceLinks':'serviceLinks';
    const button=await driver.findElement(By.css('[aria-controls="'+id+'"]'));
    await button.click();
    const list=await driver.findElement(By.id(id));
    check(await list.isDisplayed() && (await list.findElements(By.css('a'))).length===slugs.length, 'menu shows each service @'+width);
    const readable=()=>driver.executeScript(`
      const menu=document.getElementById(arguments[0]);
      const bg=getComputedStyle(menu).backgroundColor;
      return [...menu.querySelectorAll('a')].every(a=>{
        const css=getComputedStyle(a);
        return css.color!==(css.backgroundColor==='rgba(0, 0, 0, 0)'?bg:css.backgroundColor);
      });`,id);
    if(!mobile) check(await readable(),route+' service links visible before focus');
    await driver.actions().sendKeys(Key.TAB).perform();
    check(await driver.executeScript('return document.activeElement===document.getElementById(arguments[0]).querySelector("a")', id), 'first service is keyboard accessible @'+width);
    if(!mobile) check(await readable(),route+' service links visible on keyboard focus');
    await driver.actions().sendKeys(Key.ESCAPE).perform();
    check(!await list.isDisplayed() && await driver.executeScript('return document.activeElement===arguments[0]',button), 'closing services restores button focus @'+width);
    if(mobile) check(await driver.executeScript('return document.querySelector("#mobileMenu").open'), 'closing services preserves the parent menu');
  }
  // Mobile drawer: modal focus, scroll restoration, every exit and real navigation.
  const menuClosed = () => driver.wait(() => driver.executeScript('return !document.getElementById("mobileMenu").open'), 1500);
  await load('/blog/', 375);
  await driver.executeScript('window.scrollTo(0,300)');
  const menuScroll = await driver.executeScript('return scrollY');
  await openMenu();
  check(await driver.executeScript('return document.documentElement.classList.contains("menu-open") && document.getElementById("mobileMenuToggle").getAttribute("aria-expanded") === "true" && document.activeElement.matches("[data-menu-close]")'), 'drawer locks scroll, exposes state and focuses close');
  await capture('mobile-menu--375',true);
  for (let i = 0; i < 10; i++) { await driver.actions().sendKeys(Key.TAB).perform(); check(await driver.executeScript('return document.getElementById("mobileMenu").contains(document.activeElement)'), 'drawer contains keyboard focus on Tab ' + i); }
  await driver.executeScript('document.querySelector("#mobileMenu a[href]").focus()');
  await driver.actions().keyDown(Key.SHIFT).sendKeys(Key.TAB).keyUp(Key.SHIFT).perform();
  check(await driver.executeScript('const controls=[...document.querySelectorAll("#mobileMenu a[href],#mobileMenu button:not([disabled])")].filter(el=>el.getClientRects().length);return document.activeElement===controls.at(-1)'), 'drawer wraps Shift+Tab from first to last control');
  await driver.actions().sendKeys(Key.TAB).perform();
  check(await driver.executeScript('return document.activeElement===document.querySelector("#mobileMenu a[href]")'), 'drawer wraps Tab from last to first control');
  await driver.executeScript(axeSrc);
  const menuAxe = await driver.executeAsyncScript('const d=arguments[arguments.length-1];axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}}).then(r=>d(r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))))');
  result.axe.push({route:'/blog/ mobile menu',w:375,violations:menuAxe}); check(menuAxe.length === 0, 'drawer axe ' + JSON.stringify(menuAxe));
  await driver.actions().sendKeys(Key.ESCAPE).perform(); await menuClosed();
  check(await driver.executeScript('return !document.documentElement.classList.contains("menu-open") && document.activeElement.id === "mobileMenuToggle" && document.getElementById("mobileMenuToggle").getAttribute("aria-expanded") === "false"'), 'Escape restores focus and unlocks the page');
  check(await driver.executeScript('return scrollY') === menuScroll, 'drawer restores the prior scroll position');
  await openMenu(); await driver.findElement(By.css('[data-menu-close]')).click(); await menuClosed();
  await openMenu(); await driver.actions().move({origin:'viewport',x:8,y:300}).click().perform(); await menuClosed();
  await openMenu(); await driver.findElement(By.css('.menu-links a[href="/work/"]')).click(); await driver.wait(async()=>new URL(await driver.getCurrentUrl()).pathname === '/work/',1500); await settle();
  check(await driver.executeScript('return !document.getElementById("mobileMenu").open && !document.documentElement.classList.contains("menu-open")'), 'drawer link reaches Work and leaves no scroll lock');
  await openMenu(); await viewport(1440); await menuClosed(); check((await observe()).nlinksVisible, 'desktop resize closes the drawer and restores desktop navigation');
  await load('/blog/',320); await openMenu();
  check(await driver.executeScript('const menu=document.getElementById("mobileMenu");return menu.scrollWidth <= menu.clientWidth + 1 && [...menu.querySelectorAll("a,button")].every(el=>{const r=el.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth+1})'), 'drawer fits a 320px phone');
  await driver.findElement(By.css('[data-menu-close]')).click(); await menuClosed();
  await driver.sendAndGetDevToolsCommand('Emulation.setScriptExecutionDisabled',{value:true});
  await viewport(375); await driver.get(base+'/');
  const fallback=await observe(); check(fallback.mnavVisible && !fallback.menuToggleVisible, 'without JavaScript the mobile navigation links remain available');
  await driver.sendAndGetDevToolsCommand('Emulation.setScriptExecutionDisabled',{value:false});
  // reduced motion
  await driver.sendAndGetDevToolsCommand('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  for (const w of [375, 1440]) {
    await load('/', w); const rm = await observe(); check(rm.animated === 0, 'reduced motion @' + w + ': ' + rm.animated + ' elements still animate'); check(await driver.executeScript('return Array.from(document.querySelectorAll(".rv")).every(e=>getComputedStyle(e).opacity==="1")'), 'reduced motion @' + w + ': reveals visible');
    const heroState = () => driver.executeScript(`
      const active = document.querySelector('[data-zn-lane][aria-pressed=true]');
      const picture = document.querySelector('[data-zn-picture][aria-hidden=false]');
      const message = document.querySelector('.zn-message[aria-hidden=false]');
      return [active?.dataset.znLane, picture?.dataset.znPicture, message?.id,
        document.querySelector('[data-zn-pause]')?.getAttribute('aria-label')].join('/');
    `);
    check(await heroState() === 'intelligence/intelligence/zn-intelligence/Resume rotation', 'hero starts on Intelligence with reduced motion @' + w);
    const waitForLane = lane => driver.wait(async () =>
      await heroState() === lane + '/' + lane + '/zn-' + lane + '/Resume rotation', 5000,
      'homepage button, copy and artwork must change together for ' + lane + ' @' + w);
    // Hold the incoming image, then choose the current lane again. A late
    // completion or a failed decode must never blank or replace the visible lane.
    const retained = await driver.executeAsyncScript(`
      const done = arguments[arguments.length - 1];
      const image = document.querySelector('[data-zn-picture="build"] img');
      const select = lane => document.querySelector('[data-zn-lane="' + lane + '"]').click();
      const visible = () => document.querySelector('[data-zn-picture][aria-hidden=false]').dataset.znPicture;
      let release;
      const delayed = new Promise(resolve => { release = resolve; });
      image.decode = () => delayed;
      select('build');
      const during = visible();
      select('intelligence');
      release();
      requestAnimationFrame(() => {
        const late = visible();
        image.decode = () => Promise.reject(new Error('controlled image failure'));
        select('build');
        requestAnimationFrame(() => {
          delete image.decode;
          done([during, late, visible()]);
        });
      });
    `);
    check(retained.every(lane => lane === 'intelligence'), 'slow or failed homepage image replaced the active lane @' + w);
    await waitForLane('intelligence');
    const buildControl = await driver.findElement(By.css('[data-zn-lane="build"]'));
    await buildControl.click();
    await waitForLane('build');
    await buildControl.sendKeys(Key.ARROW_RIGHT);
    await waitForLane('demand');
    await driver.findElement(By.css('[data-zn-lane="intelligence"]')).click();
    await waitForLane('intelligence');
    await driver.executeScript('window.scrollTo({top:0,behavior:"instant"})');
    if (w === 375) { await openMenu(); check(await driver.executeScript('return document.getAnimations().filter(a=>a instanceof CSSTransition).length === 0'), 'drawer honours reduced motion'); await driver.actions().sendKeys(Key.ESCAPE).perform(); await menuClosed(); }
    for (const [name, sel, inner, count] of HOME_TARGETS) { const r = await driver.executeScript(REACH, sel, inner); check(r.length === count && r.every((x) => x.ok), 'reduced motion @' + w + ' home: ' + name + 's unreachable ' + JSON.stringify(r.filter((x) => !x.ok).slice(0, 3))); }
    const preview=await driver.findElement(By.css('#uso [data-case-next]'));
    // The reachability pass above ends much farther down the page. Bring the
    // real control clear of the sticky header before exercising native clicks.
    await driver.executeScript('arguments[0].scrollIntoView({block:"center",behavior:"instant"})', preview);
    await preview.click();
    await driver.wait(()=>driver.executeScript('const t=document.querySelector("#uso .uso-track");return t.scrollLeft>0 && t.scrollLeft>=t.scrollWidth-t.clientWidth-2'),1500);
    await driver.wait(async()=>!await preview.isEnabled(),1500);
    check(await driver.executeScript('return document.querySelector("#uso [data-case-count]").textContent.includes("2 / 2") && !document.querySelector("#uso [data-case-prev]").disabled'), 'second U.S. Oil preview is the final slide @'+w);
    await driver.findElement(By.css('#uso [data-case-prev]')).click();
    await driver.wait(()=>driver.executeScript('return document.querySelector("#uso .uso-track").scrollLeft===0'),1500);
    await driver.wait(()=>preview.isEnabled(),1500);
    check(await driver.executeScript(`const copy=[...document.querySelectorAll('#work .project .meta p')];return copy.length===4 && copy.every(el=>{const s=getComputedStyle(el);return parseFloat(s.fontSize)>=16 && s.textTransform==='none' && s.textAlign==='left'})`), 'readable project summaries @'+w);
    check(await driver.executeScript('return getComputedStyle(document.querySelector("#work")).backgroundColor') === 'rgb(255, 255, 255)', 'white selected work background @'+w);
    await capture('home--' + w + '--reduced-motion');
    await load('/work/', w);
    const workReady = async (index, slug) => driver.wait(() => driver.executeScript(`
      const root = document.getElementById('work-showcase');
      const selected = root.querySelector('[data-choice][aria-pressed=true]');
      const visible = root.querySelectorAll('[data-shot].on');
      return selected?.dataset.choice === '${index}' &&
        root.querySelector('[data-story][aria-hidden=false]')?.dataset.story === '${index}' &&
        visible.length === 2 && Array.from(visible).every(screen => screen.dataset.shot === '${index}' && screen.querySelector('img').naturalWidth > 0) &&
        root.querySelector('.wk-case')?.getAttribute('href') === '/work/${slug}/' &&
        root.querySelector('[data-pause]')?.getAttribute('aria-label') === 'Play rotation';
    `), 5000, 'Work slide ' + slug + ' out of sync @' + w);
    await workReady(0, 'bear-claw-usa');
    // A slow carousel module leaves the controls hidden until it has wired
    // the buttons. Both states must use the same space, even on short screens.
    check(await driver.executeScript(`
      const root = document.getElementById('work-showcase');
      const reel = root.querySelector('.wk-reel');
      const device = root.querySelector('.wk-device');
      const height = reel.getBoundingClientRect().height;
      const top = device.getBoundingClientRect().top;
      if (reel.hidden || !height || getComputedStyle(reel).visibility !== 'visible') return false;
      try {
        reel.hidden = true;
        return getComputedStyle(reel).visibility === 'hidden' &&
          reel.getBoundingClientRect().height === height && device.getBoundingClientRect().top === top;
      } finally {
        reel.hidden = false;
      }
    `), 'Work controls must reserve their full height before activation @' + w);
    // Finish the rotation interval while the next phone image is still decoding.
    // One manual step must start from Bear Claw, the project actually on screen.
    const arrow = w === 375 ? '[data-next]' : '[data-back]';
    await driver.executeAsyncScript(`
      const done = arguments[arguments.length - 1];
      const root = document.getElementById('work-showcase');
      const phone = root.querySelector('.wk-handset [data-shot="1"] img');
      const decode = phone.decode.bind(phone);
      phone.decode = () => new Promise(resolve => {
        phone.decode = decode;
        root.querySelector('${arrow}').click();
        resolve();
        done();
      });
      root.querySelector('[data-pause]').click();
      root.querySelector('[aria-pressed=true] .wk-meter span').getAnimations()[0].finish();
    `);
    if (w === 375) await workReady(1, 'carla-funk-photography');
    else await workReady(2, 'the-lampstand-va');
    await driver.findElement(By.css('#work-showcase [data-choice="0"]')).click();
    await workReady(0, 'bear-claw-usa');
    const carla = await driver.findElement(By.css('#work-showcase [data-choice="1"]'));
    await carla.click();
    await workReady(1, 'carla-funk-photography');
    await carla.sendKeys(Key.ARROW_RIGHT);
    await workReady(2, 'the-lampstand-va');
    await driver.findElement(By.css('#work-showcase [data-next]')).click();
    await workReady(0, 'bear-claw-usa');
    await load('/work/las-vegas-safety/', w); await reachAll('reduced motion @' + w + ' LVS:');
    check((await driver.findElements(By.css('.compare-grid figure'))).length === 2, 'LVS retains both original before/after presentations');
  }
  await driver.sendAndGetDevToolsCommand('Emulation.setEmulatedMedia', { features: [] });
  // Owner-reported homepage parity and the filter/reveal regression.
  await load('/', 1440);
  const homeParity = await driver.executeScript(`const badge=document.querySelector('.signature img').getBoundingClientRect();return {badge:[badge.width,badge.height],demand:getComputedStyle(document.querySelector('.home-lane-directory')).backgroundColor,cards:[...document.querySelectorAll('.zn-editorial .gallery .project .meta h3')].map(e=>e.querySelector('a')?.pathname)};`);
  check(Math.abs(homeParity.badge[0]-homeParity.badge[1]) < 1 && homeParity.badge[1] < 200, 'signature badge preserves square dimensions');
  check(homeParity.demand === NEAR_BLACK, 'Demand feature keeps the approved dark background');
  check(homeParity.cards.join('|') === ['/work/meade-tractor/','/work/general-shale/','/work/summit-marine-development/','/work/us-oil-solutions/'].join('|'), 'homepage project headings link to the four selected case studies');
  await driver.findElement(By.id('themeToggle')).click();
  check(await driver.executeScript(`return getComputedStyle(document.querySelector('.home-lane-directory')).backgroundColor`) === NEAR_BLACK, 'Demand feature remains dark in the other theme');
  await load('/work/demand/', 1440);
  await driver.executeScript(`window.scrollTo(0,document.querySelector('.wl-filterbar').getBoundingClientRect().top+scrollY-100)`);
  await driver.findElement(By.css('[data-lane-filter="Local search"]')).click();
  await driver.wait(async()=>await driver.executeScript(`const visible=[...document.querySelectorAll('[data-lane-project]:not([hidden]) .rv')].filter(e=>{const r=e.getBoundingClientRect();return r.top<innerHeight*.9&&r.bottom>0});return visible.length>0&&visible.every(e=>e.classList.contains('in'))`), 2000);
  result.states.push({homeParity,filter:'Local search reveals visible content without an extra scroll'});
  // responsive sweep (full)
  if (mode === 'full') for (const [route] of [['/'], ['/services/ai-search-optimization/'], ['/work/las-vegas-safety/'], ['/about/'], ['/contact/'], ['/blog/']]) for (const w of [320, 375, 768, 1024, 1440, 2560]) { await load(route, w); check(!(await observe()).overflow, route + ' overflow at ' + w); }
  // blog filters
  await load('/blog/', 375);
  for (const layer of ['Build', 'Demand', 'Intelligence', 'All']) { await driver.executeScript('const s=document.querySelector("[data-layer-select]");s.value=arguments[0];s.dispatchEvent(new Event("change",{bubbles:true}));', layer); const s = await driver.executeScript('return {count:document.querySelector("[data-result-count]").textContent,visible:Array.from(document.querySelectorAll("[data-blog-list] article")).filter(x=>x.getClientRects().length>0).map(x=>x.dataset.layer)}'); check(s.visible.length > 0 && s.visible.every((l) => layer === 'All' || l === layer), 'blog filter ' + layer); result.states.push({ filter: layer, ...s }); }
  await driver.executeScript('const s=document.querySelector("[data-topic-select]");s.value="seo";s.dispatchEvent(new Event("change",{bubbles:true}));'); check(await driver.executeScript('const v=Array.from(document.querySelectorAll("[data-blog-list] article")).filter(x=>x.getClientRects().length>0); return v.length>0 && v.every(x=>x.dataset.topics.split(" ").includes("seo"))'), 'topic filter seo');
  await driver.executeScript('document.querySelector("[data-layer-select]").value="Intelligence";const s=document.querySelector("[data-topic-select]");s.value="local-seo";s.dispatchEvent(new Event("change",{bubbles:true}));'); check(await driver.findElement(By.css('[data-empty]')).isDisplayed() && (await driver.executeScript('return Array.from(document.querySelectorAll("[data-blog-list] article")).every(x=>x.getClientRects().length===0)')), 'empty state shows and every card is hidden'); await driver.findElement(By.css('[data-clear-filter]')).click(); check((await driver.executeScript('return document.querySelector("[data-result-count]").textContent')) === posts.length+' articles', 'clear filters → full archive');
  check(((await (await fetch(base + '/blog/?layer=Build')).text()).length > 0), '?layer= query accepted');
  // contact: preselect (incl. hostile slugs), 3 steps with validation; the final send is not exercised
  for (const slug of [...slugs, 'unknown', '<img src=x onerror=alert(1)>', 'shopify&service=seo']) { const qv = slug === 'shopify&service=seo' ? slug : encodeURIComponent(slug); await load('/contact/?service=' + qv, 375); const sel = await driver.executeScript('return Array.from(document.querySelectorAll("[data-service]:checked")).map(x=>x.value)'); check(JSON.stringify(sel) === JSON.stringify(slugs.includes(slug) ? [slug] : []), 'preselect ' + slug); }
  await load('/contact/?service=shopify', 375);
  await driver.findElement(By.css('[data-next]')).click(); check((await driver.findElement(By.css('[data-form-error]')).getText()).length > 0, 'invalid step announces error');
  for (const [id, v] of [['name', 'Review Visitor'], ['company', 'Review Company'], ['email', 'reviewer@example.test'], ['website', 'https://example.test']]) await driver.findElement(By.id('inquiry-' + id)).sendKeys(v);
  await driver.findElement(By.css('[data-next]')).click(); await driver.executeScript('document.getElementById("inquiry-budget").selectedIndex=2;document.getElementById("inquiry-timeline").selectedIndex=1'); await driver.findElement(By.css('[data-next]')).click();
  await driver.findElement(By.id('inquiry-message')).sendKeys('Inquiry text for the local browser check.');
  const lastLabel = await driver.executeScript('return document.querySelector("[data-next]").textContent'); check(lastLabel === 'Request a proposal', 'last step offers Request a proposal (got "' + lastLabel + '")');
  // Replace fetch in this isolated test page: no request can create a real inquiry.
  await driver.executeScript(`window.fetch=()=>new Promise(resolve=>{window.resolveInquiryTest=()=>resolve(new Response(JSON.stringify({error:'Complete the required fields with valid information',field:'email'}),{status:422,headers:{'content-type':'application/json'}}))})`);
  await driver.findElement(By.css('[data-next]')).click();
  check(!(await driver.findElement(By.css('[data-back]')).isEnabled()), 'Back is disabled while sending');
  await driver.executeScript('window.resolveInquiryTest()');
  await driver.wait(async()=>await driver.findElement(By.id('inquiry-email')).isDisplayed(),2000);
  check(await driver.executeScript(`return document.activeElement.id==='inquiry-email'&&document.querySelector('#inquiry-email').getAttribute('aria-invalid')==='true'&&document.querySelector('#inquiry-email-error').textContent.includes('email')&&document.querySelector('#inquiry-message').value.length>0`), 'server field error returns focus to the invalid step and preserves values');
  result.states.push({ contact: 'steps, validation, pending control and stubbed server field recovery verified; no inquiry sent' });
  if (mode === 'full') { await driver.sendAndGetDevToolsCommand('Emulation.setScriptExecutionDisabled', { value: true }); await driver.get(base + '/contact/'); check((await Promise.all((await driver.findElements(By.css('fieldset'))).map((f) => f.isDisplayed()))).every(Boolean), 'no-JS: all fieldsets visible'); check(await driver.findElement(By.css('[data-nojs-submit]')).isDisplayed(), 'no-JS: fallback control visible'); check(!(await driver.findElement(By.css('[data-next]')).isDisplayed()), 'no-JS: JS-only Continue hidden');
    await driver.get(base + '/work/');
    check(await driver.executeScript(`return document.querySelector('#work-showcase .wk-case')?.getAttribute('href') === '/work/bear-claw-usa/' &&
      !!document.querySelector('#work-showcase a[href="#selected-projects"]') &&
      document.querySelector('#work-showcase .wk-reel[hidden]')?.getClientRects().length === 0`),
      'Work must expose case and gallery links without nonfunctional buttons when script is off');
    for (const w of [375, 1440]) { await viewport(w); await driver.get(base + '/work/las-vegas-safety/'); await reachAll('no-JS @' + w + ' LVS:'); check((await driver.findElements(By.css('.compare-grid figure'))).length === 2, 'no-JS LVS retains both before/after presentations'); await driver.get(base + '/'); for (const [name, sel, inner, count] of HOME_TARGETS) { const r = await driver.executeScript(REACH, sel, inner); check(r.length === count && r.every((x) => x.ok), 'no-JS @' + w + ' home: ' + name + 's unreachable'); } }
    await driver.sendAndGetDevToolsCommand('Emulation.setScriptExecutionDisabled', { value: false }); }
  // Summit's single report should move with the page and still open full-size.
  await load('/work/summit-marine-development/', 1440);
  const report = await driver.findElement(By.css('#cHz .case-image'));
  await driver.executeScript('arguments[0].scrollIntoView({block:"center",behavior:"instant"})',report);
  const reportY = () => driver.executeScript('return arguments[0].getBoundingClientRect().top', report);
  const before = await reportY();
  await driver.executeScript('scrollBy({top:100,behavior:"instant"})');
  check(Math.abs(before - await reportY() - 100) <= 1 && await driver.executeScript(`const t=document.getElementById("cHzTrack");return t.querySelectorAll("figure").length===1 && t.scrollWidth<=t.clientWidth+1`), 'single report scrolls normally and fits the page');
  await report.click();
  await driver.wait(()=>driver.executeScript('return document.querySelector(".gallery-viewer[open] .viewer-stage img")?.naturalWidth > 0'),2500);
  await driver.actions().sendKeys(Key.ESCAPE).perform();
  await driver.wait(()=>driver.executeScript('return document.activeElement === arguments[0] && !document.querySelector(".gallery-viewer[open]")',report),1500);
  // Gallery navigation must still work after zoom and when an end control becomes disabled.
  await load('/work/carla-funk-photography/', 390);
  const upload = await driver.findElement(By.css('#image-manager .lead a.original-image'));
  await driver.executeScript('arguments[0].focus()', upload);
  await driver.actions().sendKeys(Key.ENTER).perform();
  const galleryImage = () => driver.executeScript('return document.querySelector(".gallery-viewer[open] .viewer-stage img")?.src');
  const firstImage = await driver.wait(galleryImage, 3000);
  const zoom = await driver.findElement(By.css('[data-viewer-zoom]'));
  await zoom.click(); await zoom.click();
  await driver.actions().sendKeys(Key.ARROW_RIGHT).perform();
  await driver.wait(async () => { const source = await galleryImage(); return source && source !== firstImage; }, 3000);
  const galleryFocus = () => driver.executeScript('return document.querySelector(".gallery-viewer[open]").contains(document.activeElement)');
  check(await galleryFocus(), 'gallery retains keyboard focus when an image changes after zoom');
  await driver.actions().sendKeys(Key.ARROW_LEFT).perform();
  await driver.wait(async () => (await galleryImage()) === firstImage, 3000);
  await driver.findElement(By.css('[data-viewer-next]')).click();
  await driver.findElement(By.css('[data-viewer-prev]')).click();
  check(await galleryFocus(), 'gallery retains keyboard focus when Previous becomes disabled');
  await driver.actions().sendKeys(Key.ESCAPE).perform();
  await driver.wait(() => driver.executeScript('return document.activeElement === arguments[0]',upload),1500);
  // INP from Event Timing: trusted clicks and keys on the main controls. Entries under the 16 ms observer floor are
  // not reported, so performance.interactionCount proves the interactions happened; the slowest must stay < 100 ms.
  const INP = `return new Promise((done) => { const seen = []; new PerformanceObserver((l) => seen.push(...l.getEntries())).observe({ type: 'event', buffered: true, durationThreshold: 16 });
    setTimeout(() => { const by = new Map(); for (const e of seen) if (e.interactionId) by.set(e.interactionId, Math.max(by.get(e.interactionId) || 0, e.duration)); done({ count: performance.interactionCount, reported: by.size, worst: Math.max(0, ...by.values()) }); }, 400); });`;
  result.inp = [];
  for (const [route, steps] of [
    ['/', [['click', '#themeToggle'], ['click', '#themeToggle']]],
    ['/blog/', [['select', '[data-layer-select]', 'Build'], ['select', '[data-layer-select]', 'Demand'], ['select', '[data-topic-select]', 'SEO'], ['select', '[data-layer-select]', 'All layers']]],
    ['/contact/', [['click', '[data-next]'], ['type', '#inquiry-name']]],
  ]) {
    await load(route, 1440);
    for (const [kind, sel, value] of steps) { const el = await driver.findElement(By.css(sel)); await driver.executeScript('arguments[0].scrollIntoView({block:"center"})', el); if (kind === 'click') await el.click(); else if (kind === 'select') await el.sendKeys(value, Key.ENTER); else await el.sendKeys('Ana'); await new Promise((r) => setTimeout(r, 120)); }
    const m = await driver.executeScript(INP); result.inp.push({ route, ...m });
    check(m.count >= steps.length && m.worst < 100, route + ' INP ' + Math.round(m.worst) + ' ms over ' + m.count + ' interactions (needs < 100 ms)');
  }
  // Only the isolated loopback browser uses stand-ins. No request is submitted.
  if (mode==='full' && new URL(base).hostname==='127.0.0.1') {
    await driver.executeScript('localStorage.removeItem("zinc-privacy")');
    // Mirror the real provider bootstraps in the document head, before the form module.
    await driver.sendAndGetDevToolsCommand('Page.addScriptToEvaluateOnNewDocument',{source:`
      window.proposalEvents=[];
      window.addEventListener('zinc:consent',()=>{
        window.gtag=(cmd,event,params)=>{if(cmd==='event')window.proposalEvents.push([event,params.service_slug])};
        window.clarity=(cmd,event)=>{if(cmd==='event')window.proposalEvents.push([event])};
      },{once:true});
    `});
    await load('/contact/?service=seo',375);
    await driver.findElement(By.css('[data-privacy-accept]')).click();
    await driver.findElement(By.id('inquiry-name')).sendKeys('Test');
    const events=await driver.executeScript('return window.proposalEvents');
    check(JSON.stringify(events)===JSON.stringify([['rfp_form_view','seo'],['rfp_form_view'],['rfp_form_start','seo'],['rfp_form_start']]), 'first consent counts the open proposal before the first input, once per provider');
  }
} catch (e) { result.failures.push(e.stack); throw e; }
finally {
  result.completedAt = new Date().toISOString(); await save('verification-' + mode + '.json', result);
  console.log(JSON.stringify({ mode, routes: result.routes.length, axeRuns: result.axe.length, screenshots: result.screenshots.length, inp: result.inp, failures: result.failures }, null, 2));
  if (result.failures.length) process.exitCode = 1;
  if (driver) await driver.quit(); if (server) server.kill('SIGTERM');
}
