#!/usr/bin/env node
// Static dist/ gate for the Oct 2026 redesign. Exits non-zero with every failure listed.
// Replaces the preview-era assertions (thread ids, noindex everywhere, [RECEIPT]/
// [OWNER CONFIRM] markers, data-theme="dark" ban, data-home-band order) with the
// launch set: real SEO head on every page, no placeholder markers, dark theme
// allowed, link integrity, font output, JS budget, JSON-LD, sitemap/robots,
// redirect routes, CSP meta and a secret scan.
import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import {createHash} from 'node:crypto';
import {trackingPrivacyScript} from '../src/lib/tracking-privacy.ts';
import { caseScreens } from '../src/data/case-screens.ts';
import { clientOrder, workFor, nextClient } from '../src/data/client-work.ts';
import { laneNames, workLanes } from '../src/data/work-lanes.ts';

const root = process.cwd();
// With on-demand routes, @astrojs/vercel builds in server mode: prerendered files land in dist/client/
// (copied to .vercel/output/static/), and redirects exist only as routes in .vercel/output/config.json.
const distDir = path.join(root, 'dist', 'client');
const failures = [];
const fail = (m) => failures.push(m);
const check = (ok, m) => { if (!ok) fail(m); };
// Design-level invariants that live in CSS (cursor correction: no blend mode anywhere).
for (const f of ['src/styles/site.css', 'src/styles/home.css']) { const css = await readFile(path.join(root, f), 'utf8'); check(!/mix-blend-mode:\s*difference/.test(css), f + ' still uses mix-blend-mode:difference (mauve cursor tint)'); check(/prefers-reduced-motion/.test(css), f + ' lacks the prefers-reduced-motion block'); }
const exists = async (p) => { try { await access(p); return true; } catch { return false; } };

// This standalone HTML download runs offline and is not a site route.
const calculatorFile = 'downloads/shopping-bid-calculator.html';
const managementFile = 'downloads/shopping-management-calculators.html';
const managementTools = await readFile(path.join(distDir,managementFile),'utf8');
check(managementTools.includes('noindex,nofollow') && (managementTools.match(/<form id=/g)||[]).length===3, 'missing offline Shopping management calculators');
const calculator = await readFile(path.join(distDir,calculatorFile),'utf8');
check(calculator.includes('noindex,nofollow') && (calculator.match(/<form id=/g)||[]).length===3, 'missing offline Shopping calculators');
const guideConfigs = JSON.parse(await readFile('src/data/interactive-guides.json', 'utf8'));
const toolsFiles = new Set(Object.values(guideConfigs).map(g => 'downloads/'+g.key+'-tools.html'));
const htmlFiles = (await readdir(distDir, { recursive: true })).filter((e) => e.endsWith('.html') && e!==calculatorFile && e!==managementFile && !toolsFiles.has(e)).sort();
check(htmlFiles.length > 0, 'dist/ contains no built HTML files — run npm run build first');
const pages = [];
for (const rel of htmlFiles) pages.push({ rel, html: await readFile(path.join(distDir, rel), 'utf8') });

// ---- expected route set. Keep the migrated snapshot and authored additions distinct. ----
const SERVICE_SLUGS = ['shopify','web-design','apps','seo','local-seo','ai-search-optimization','google-search-ads','shopping-ads','social-ads','tiktok-ads','business-intelligence'];
const CASE_SLUGS = ['carla-funk-photography','ballad-health','meade-tractor','general-shale','us-oil-solutions','las-vegas-safety','summit-marine-development','zinc-fusion-v16','the-lampstand-va','straight-street-ministries','bear-claw-usa','felon-motorwerk','miami-tactical','fraim-cawley-company','smoky-mountain-survival','andrew-neese','porsche-roanoke'];
const STATIC = ['', 'services', 'work', 'work/build', 'work/demand', 'work/intelligence', 'about', 'contact', 'locations/miami', 'locations/panama-city', 'thanks', 'subscribe', 'blog', 'privacy', 'terms', '404'];
const { authoredArticles } = await import('../src/data/article-library.ts');
const { authors, authorFor, authorPath } = await import('../src/data/authors.ts');
const POST_SLUGS = authoredArticles.map((p) => p.slug);
const CATEGORY_SLUGS = SERVICE_SLUGS;
check(SERVICE_SLUGS.every(s=>pages.find(p=>p.rel==='services/'+s+'/index.html')?.html.includes('href="/blog/category/'+s+'/"')), 'all 11 services must link their matching blog pillars');
const expected = [
  ...STATIC.map((s) => (s ? s + '/index.html' : 'index.html')),
  ...SERVICE_SLUGS.map((s) => 'services/' + s + '/index.html'),
  ...CASE_SLUGS.map((s) => 'work/' + s + '/index.html'),
  ...CATEGORY_SLUGS.map(s=>'blog/category/'+s+'/index.html'),
  ...POST_SLUGS.map((s) => 'blog/' + s + '/index.html'),
  ...authors.map((a) => 'authors/' + a.id + '/index.html'),
];
for (const e of expected) check(htmlFiles.includes(e) || htmlFiles.includes(e.replace('404/index.html', '404.html')), 'missing built page: ' + e);
const { redirects } = await import(new URL('../src/data/redirects.ts', import.meta.url).href);
const ALIAS_FILES = Object.keys(redirects).map((a) => a.replace(/^\/|\/$/g, '') + '/index.html');
const extra = htmlFiles.filter((f) => !expected.includes(f) && f !== '404.html' && !ALIAS_FILES.includes(f));
check(extra.length === 0, 'unexpected built pages: ' + extra.join(', '));
// Separate the forecasting platform and nonprofit support from commercial case claims.
const fusion = pages.find(p => p.rel === 'work/zinc-fusion-v16/index.html')?.html || '';
check(fusion.includes('Chris Stacy') && fusion.includes('In development'), 'Fusion case must name Chris Stacy and its development status');
check(!fusion.includes('zinc-fusion-v16.vercel.app'), 'Fusion case must not expose the unredacted live application');
for (const slug of ['the-lampstand-va', 'straight-street-ministries']) {
  const html = pages.find(p => p.rel === 'work/' + slug + '/index.html')?.html || '';
  check(html.includes('Pro bono') && html.includes('Keith Farmer'), slug + ' must identify the nonprofit support relationship');
  check(!html.includes('The layers in use.'), slug + ' must use the nonprofit presentation');
}
// Every available source-backed comparison uses the shared accessible slider.
for (const slug of ['las-vegas-safety','carla-funk-photography','us-oil-solutions','the-lampstand-va']) {
  const html = pages.find(p => p.rel === 'work/' + slug + '/index.html')?.html || '';
  check(html.includes('data-compare') && html.includes('type="range"') && html.includes('data-compare-to="100"') && html.includes('data-compare-to="0"'), slug + ' lacks before/after controls');
}
const carla = pages.find(p => p.rel === 'work/carla-funk-photography/index.html')?.html || '';
check(['2025','2026','Portfolio Studio','carla-home-live-desktop.','carla-studio-upload.','carla-studio-edit.','carla-studio-preview.','carla-studio-phone-edit.'].every(s=>carla.includes(s)), 'Carla needs the launch comparison, gallery upload, editing, mobile and preview screens');
check(!/in progress|in development/i.test(carla.split('data-case-pages="carla-funk-photography"')[1]?.split('</article>')[0] || ''), 'Carla’s published site still reads as a proposed upgrade');
check(['heirloom','modern-muse','blue-ridge','brand-study','portfolio-experience','meet-connect','portfolio-manager'].every(name=>carla.includes('upgrade-'+name+'.')), 'Carla needs the full original design review');
check(['family','wedding','children','couples','maternity','senior','christmas','pets','formal-events','specialty','band-group'].every(name=>carla.includes('carla-portfolio-'+name+'.')), 'Carla needs all eleven public portfolio collections');
const lampstand = pages.find(p => p.rel === 'work/the-lampstand-va/index.html')?.html || '';
check(lampstand.includes('https://the-lampstand.vercel.app/') &&
  lampstand.includes('https://claude.ai/artifact/QioF48wuNQ2eDLmejrKQ9F') &&
  ['warm-editorial', 'bold-geometry', 'care-community', 'story-education'].every(board =>
    lampstand.includes('href="/_astro/lampstand-' + board + '.')), 'The Lampstand needs its website preview and all four full-size design boards');
const oilCase = pages.find(p => p.rel === 'work/us-oil-solutions/index.html')?.html || '';
check(oilCase.includes('https://usos-website-blush.vercel.app/') &&
  oilCase.includes('build-oil-wide.') && oilCase.includes('id="operations-app"') && oilCase.includes('id="website"'),
  'U.S. Oil needs the new website preview and a separate operations app');
const designPhotos = new Set([...carla.matchAll(/href="\/_astro\/carla-print-(\d+)\./g)].map(m=>m[1]));
check(designPhotos.size === 14, 'Carla’s design studies need fourteen distinct full-size photo links');
for(const [slug,images] of Object.entries({
  'meade-tractor':['meade-directory','meade-abingdon','meade-johnson-city'],
  'general-shale':['shale-collection','shale-sample','shale-finishes','shale-applications'],
  'ballad-health':['ballad-announcement','ballad-about'],
})){
  const body=pages.find(p=>p.rel==='work/'+slug+'/index.html')?.html||'';
  check(images.every(key=>body.includes('/_astro/'+key+'.')) && body.includes('December 2026'),slug+' lacks its dated public reference images');
}
for (const [slug, pairs] of Object.entries({
  'carla-funk-photography': ['carla-family-page','carla-contact-page'],
  'bear-claw-usa': ['bear-concrete','bear-asphalt','bear-tools'],
  'us-oil-solutions': ['uos-program','uos-delivery','uos-recycling'],
})) {
  const body = pages.find(p => p.rel === 'work/' + slug + '/index.html')?.html || '';
  for (const key of pairs) for (const device of ['desktop','mobile']) {
    check(body.includes('href="/_astro/' + key + '-' + device + '.'), slug + ' needs an enlargable ' + device + ' view of ' + key);
  }
}
const ballad = pages.find(p => p.rel === 'work/ballad-health/index.html')?.html || '';
check(ballad.includes('Enterprise SEO') && ballad.includes('2018') && ballad.includes('thousands of pages') && ballad.includes('SEO technician'), 'Ballad must retain its 2018 enterprise SEO role and scale');
// Owner, 20 Oct 2026: Once Upon a Book Club is removed from the public site, with every image of it.
for (const p of pages) check(!/once upon a book club|once-upon-a-book-club|onceuponabookclub|ouabc/i.test(p.html), p.rel + ' still references Once Upon a Book Club');
for (const file of await readdir(distDir, { recursive: true })) check(!/ouabc|once-upon|book-?club/i.test(String(file)), 'dist/' + file + ' is a Once Upon a Book Club file');
const SITE = 'https://www.zincdigital.co';
const NOINDEX_PAGES = ['thanks/index.html', '404/index.html', 'subscribe/index.html'];
const readText = async (rel) => { try { return await readFile(path.join(distDir, rel), 'utf8'); } catch { return null; } };
const sitemap = await readText('sitemap.xml');
check(sitemap !== null, 'dist/sitemap.xml missing');
if (sitemap !== null) {
  const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]).sort();
  const want = expected.filter((e) => !NOINDEX_PAGES.includes(e)).map((e) => SITE + '/' + e.replace(/index\.html$/, '')).sort();
  check(JSON.stringify(locs) === JSON.stringify(want), 'sitemap.xml should list exactly the ' + want.length + ' indexable pages; missing: ' + want.filter((u) => !locs.includes(u)).join(', ') + '; extra: ' + locs.filter((u) => !want.includes(u)).join(', '));
}
const llms = await readText('llms.txt');
check(llms !== null && llms.startsWith('# ZINC Digital\n') && llms.includes(SITE + '/contact/'), 'llms.txt must describe ZINC and link to its public contact page');
if (llms) check(!/\/admin\/|\/api\//.test(llms), 'llms.txt must not advertise private routes');

// Vercel aliases stay noindex; the live domain must not inherit that header at cutover.
const projectHeaders = JSON.parse(await readFile(path.join(root, 'vercel.json'), 'utf8'));
const robotsRules = projectHeaders.headers.filter(rule => rule.source !== '/content-revision.json' && rule.headers.some(header => header.key.toLowerCase() === 'x-robots-tag'));
const receiptRule=projectHeaders.headers.find(rule=>rule.source==='/content-revision.json');
check(receiptRule?.headers.some(header=>header.key==='Cache-Control'&&header.value==='no-store')&&receiptRule?.headers.some(header=>header.key==='X-Robots-Tag'&&header.value==='noindex, nofollow'),'The opaque content receipt must be uncached and noindex');
check(robotsRules.length === 1 && robotsRules[0].has?.some(condition => condition.type === 'host' && new RegExp('^' + condition.value + '$').test('zinc-digital-web.vercel.app') && !new RegExp('^' + condition.value + '$').test('www.zincdigital.co')), 'X-Robots-Tag must match Vercel hosts without blocking www.zincdigital.co');

const expectAnalytics = process.argv.includes('--analytics=on');
for (const {rel, html} of pages) {
  const tags = Array.from(html.matchAll(/https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=GT-NNZRWNCF/g));
  check(tags.length === (expectAnalytics ? 1 : 0), rel + ' has an unexpected Google tag count for this build');
  if (expectAnalytics) {
    check(html.includes('tag.async=true'), rel + ' Google tag must be asynchronous');
    check(html.includes("'G-BV43HRVJ18'") && html.includes("'AW-17071018445'"), rel + ' must configure the existing Google destinations');
    check(html.includes('https://*.google-analytics.com') && html.includes('https://www.googletagmanager.com'), rel + ' CSP must allow the Google tag and collection');
  }
}
const robots = await readText('robots.txt');
check(robots !== null, 'dist/robots.txt missing');
if (robots !== null) {
  const lines = robots.split('\n').map((l) => l.trim()).filter(Boolean);
  for (const l of ['User-agent: *', 'Disallow: /admin/', 'Disallow: /api/', 'Sitemap: ' + SITE + '/sitemap.xml']) check(lines.includes(l), 'robots.txt lacks "' + l + '"');
  check(!lines.some((l) => /^Disallow:\s*\/thanks\//.test(l)), 'robots.txt must not disallow /thanks/ (it is noindex instead)');
  check(!lines.some((l) => /^Disallow:\s*\/\s*$/.test(l)), 'robots.txt disallows the whole site');
}
for (const img of ['og/home.png','og/work.png','og/build.png','og/demand.png','og/intelligence.png','og/article.png','logos/general-shale.png','logos/us-oil.png','logos/google-partner.png']) check(await exists(path.join(distDir, img)), 'dist/' + img + ' missing');
// Approved assets may be optimized from src/assets or served directly from public.
// A source field records provenance; it is not an instruction to fetch a retired host.
const siteAssets = JSON.parse(await readFile(path.join(root, 'src/data/assets.site.json'), 'utf8'));
for (const [key, a] of Object.entries(siteAssets)) {
  const present = await exists(path.join(root, 'src/assets', a.src)) || await exists(path.join(root, 'public', a.src));
  check(present, 'Local asset ' + a.src + ' missing for ' + key);
}

// ---- per page ----
const NOINDEX_OK = new Set(['thanks/index.html', '404.html', '404/index.html', 'subscribe/index.html']);
const PLACEHOLDER = /\[(RECEIPT|OWNER CONFIRM|LOGO|PHOTO PENDING|PLACEHOLDER|TODO)[^\]]*\]|Receipt pending|\bTBD\b|\bTODO\b|\bFIXME\b|lorem ipsum|coming soon|placeholder text/i;
// Every build is production: no demo or preview wording anywhere.
const PREVIEW_WORDING = /design preview|mockup|Demo inquiry|sample information|Inquiry preview|Demo confirmation|Marked preview|non-sending demo/i;
const BANNED_ABBREVIATION = new RegExp('\\b' + String.fromCharCode(71, 69, 79) + '\\b');
const text = (html) => html.replace(/<script\b[\s\S]*?<\/script\s*>/gi, ' ').replace(/<style\b[\s\S]*?<\/style\s*>/gi, ' ').replace(/<[^>]+>/g, ' ');
const hrefs = (html) => Array.from(html.matchAll(/href=["']([^"']+)["']/g), (m) => m[1]);
// On-demand (server-rendered) routes are not in dist/; they are gated by src/middleware.ts.
const SERVER_ROUTES = ['/admin/', '/admin/login/', '/admin/auth/confirm/', '/contact/send/', '/api/inquiries/', '/api/admin/signout/', '/api/admin/notify/', '/api/admin/research/chat/', '/api/admin/research/ingest/'];
const resolves = async (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean.startsWith('/')) return true;
  if (SERVER_ROUTES.includes(clean) || SERVER_ROUTES.includes(clean + '/')) return true;
  if (clean === '/') return exists(path.join(distDir, 'index.html'));
  const rel = clean.replace(/^\/+/, '');
  return (await exists(path.join(distDir, rel))) || (await exists(path.join(distDir, rel, 'index.html')));
};
for (const { rel, html } of pages) {
  const is404 = rel === '404.html' || rel === '404/index.html';
  check(/<title>[^<]+<\/title>/.test(html), rel + ' has no <title>');
  check(/<meta name="description" content="[^"]{20,}"/.test(html), rel + ' has no usable meta description');
  check(/<link rel="canonical" href="https:\/\/www\.zincdigital\.co\/[^"]*"/.test(html), rel + ' has no canonical');
  check(/<meta property="og:image" content="https:\/\/www\.zincdigital\.co\/(?:og\/[a-z-]+\.png|_astro\/[^/?]+\.webp(?:\?dpl=[A-Za-z0-9_-]+)?)"/.test(html), rel + ' has no valid og:image');
  const ld = []; for (const b of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { const j = JSON.parse(b[1]); ld.push(...(j['@graph'] || [j])); } catch (e) { fail(rel + ' has JSON-LD that does not parse: ' + e.message); } }
  const types = ld.map((x) => x['@type']);
  check(types.includes('Organization') && types.includes('WebSite') && types.includes('BreadcrumbList') && types.filter((x) => x === 'LocalBusiness').length === 2, rel + ' JSON-LD lacks Organization, the two office locations, WebSite or BreadcrumbList: ' + types.join(', '));
  if (rel.startsWith('services/') && rel !== 'services/index.html') check(types.includes('Service'), rel + ' JSON-LD lacks Service');
  if (rel.startsWith('blog/category/')) check(types.includes('CollectionPage') && !types.includes('BlogPosting'),rel+' must describe a category collection');
  if (rel.startsWith('blog/') && rel !== 'blog/index.html' && !rel.startsWith('blog/category/')) {
    const a = ld.find((x) => x['@type'] === 'BlogPosting');
    const primary=(a?.isPartOf?.[0]?.['@id']||'').match(/\/blog\/category\/([a-z-]+)\/#webpage$/)?.[1];
    check(SERVICE_SLUGS.includes(primary) && a.isPartOf.filter(part=>/\/blog\/category\//.test(part['@id']||'')).length === 1 && a.isPartOf.some(part=>part['@id']===SITE+'/blog/#publication'), rel+' must have one primary-service pillar');
    check(html.includes('href="/services/'+primary+'/"') && html.includes('href="/blog/category/'+primary+'/"'), rel+' must link its assigned service and pillar');
    const tableIds = [...html.matchAll(/<table\b[^>]*id="(article-table-\d+)"/g)].map(match=>match[1]);
    const tableParts = (a?.hasPart || []).filter(part=>part['@type']==='Table');
    check(tableIds.length>0 && tableParts.length===tableIds.length && tableIds.every((id,i)=>tableParts[i].url===a.url+'#'+id && tableParts[i].name),rel+' article tables must match visible table anchors and names');
    check(/href="\/downloads\/[^"]+\.(csv|xlsx|pdf)"/.test(html),rel+' needs a reader worksheet or workbook');
    const htmlService=html.match(/<html[^>]*data-service-slug="([a-z-]+)"/)?.[1];
    const proposalService=html.match(/<aside[^>]*data-proposal-bar[^>]*data-service-slug="([a-z-]+)"/)?.[1];
    check(htmlService===primary && proposalService===primary, rel+' analytics/proposal service must match article ownership');
    const profile = a?.author?.name && authorFor(a.author.name);
    check(!!a && ['Person', 'Organization'].includes(a.author?.['@type']) && !!a.author?.name && (a.author['@type'] === 'Organization') === (a.author.name === 'Team ZINC'), rel + ' has an inaccurate Article author');
    if (profile) check(a.author.url === SITE + authorPath(profile.id) && a.author['@id'] === SITE + authorPath(profile.id) + '#person' && a.author.name === profile.schemaName, rel + ' author must reference the correct profile');
    check(/T\d\d:\d\d:\d\d(?:Z|[+-]\d\d:\d\d)$/.test(a?.datePublished || '') && /T\d\d:\d\d:\d\d(?:Z|[+-]\d\d:\d\d)$/.test(a?.dateModified || ''), rel + ' Article dates require a timezone');
  }
  if (rel.startsWith('authors/')) check(types.includes('Person') && types.includes('ProfilePage'), rel + ' lacks Person/ProfilePage structured data');
  const hasNoindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  check(hasNoindex === NOINDEX_OK.has(rel), rel + (hasNoindex ? ' is noindex but should be indexable' : ' must be noindex'));
  const themeToggle = html.match(/<button\b[^>]*\bid="themeToggle"[^>]*>[\s\S]*?<\/button>/)?.[0] || '';
  check(/\btype="button"/.test(themeToggle) && /\baria-label="[^"]+"/.test(themeToggle) && /class="ic"[^>]*aria-hidden="true"/.test(themeToggle), rel + ' is missing the accessible icon-only appearance toggle');
  check(themeToggle.replace(/<[^>]+>/g, '').trim() === '' && !themeToggle.includes('data-theme-label'), rel + ' appearance toggle must not render a visible text label');
  check(!/mix-blend-mode:\s*difference/.test(html), rel + ' cursor still uses mix-blend-mode difference');
  check(!html.includes('id="zsCur"') && html.includes('class="zs-grain"'), rel + ' must retain grain and use the native cursor');
  check(html.includes('href="/contact/#message-jaymie"'), rel + ' is missing the private Jaymie message link');
  check(!html.includes('href="/admin/"'), rel+' exposes the admin link in public HTML');
  check(!/href="(?:tel:|sms:)|"telephone"/.test(html), rel + ' exposes a phone contact');
  check(html.includes('href="/contact/"'), rel + ' is missing a /contact/ link');
  check(!html.includes('href="#"'), rel + ' contains a bare href="#"');
  check(!html.includes('ZINC%20Site.dc.html') && !html.includes('.dc.html') && !/href="#\//.test(html), rel + ' still has a design-preview (hash or .dc.html) link');
  check(!/https:\/\/www\.zincdigital\.co\/wp-content\//.test(html), rel + ' hot-links an image from the WordPress site');
  check(!/["'(=]\/wp-content\//.test(html), rel + ' references a relative wp-content URL');
  check(!/["' ]\/work\/[^"' ]+\.png/.test(html), rel + ' serves a raw case PNG instead of the optimized image');
  for (const tag of html.match(/<img\b[^>]*>/g) || []) check(/\swidth=/.test(tag) && /\sheight=/.test(tag), rel + ' has an <img> without width and height: ' + tag.slice(0, 120));
  check(!/fonts\.googleapis\.com/.test(html), rel + ' loads Google Fonts directly (fonts must come from astro:assets)');
  check(!BANNED_ABBREVIATION.test(html), rel + ' contains the banned abbreviation for generative search');
  const t = text(html);
  const m = PLACEHOLDER.exec(t);
  check(!m, rel + ' renders a placeholder marker: "' + (m && m[0]) + '"');
  // Site copy only: migrated article bodies may use these words in their own sense ("mockup" in a design article).
  const copy = text(html.replace(/<article class="p-prose[\s\S]*?<\/article>/g, ' '));
  // Owner-confirmed Felon deliverables include mockups; the term describes the work, not a preview site.
  const productionCopy = ['work/felon-motorwerk/index.html','locations/miami/index.html'].includes(rel) ? copy.replace(/\bmockups?\b/gi, 'design presentations') : copy;
  const pw = PREVIEW_WORDING.exec(productionCopy);
  check(!pw, rel + ' renders demo or preview wording: "' + (pw && pw[0]) + '"');
  for (const h of hrefs(html)) check(await resolves(h), rel + ' links to "' + h + '" which does not resolve in dist/');
  const woff2 = new Set(Array.from(html.matchAll(/url\("([^"]+\.woff2(?:\?[^"]*)?)"\)/g), (m) => m[1]));
  const embedded = [...html.matchAll(/url\("data:font\/woff2;base64,([^"\)]+)"\)/g)];
  check(woff2.size === 2 && embedded.length === 1 && Buffer.from(embedded[0][1], 'base64').toString('ascii',0,4) === 'wOF2', rel + ' must ship two external font faces and one embedded display face');
  const preloads = html.match(/<link[^>]+rel="preload"[^>]+as="font"[^>]*>/g) || [];
  const fontPreloads = new Set(preloads.map((tag) => tag.match(/href="([^"]+)"/)?.[1]));
  check(preloads.length === 3 && fontPreloads.size === 3 && [...woff2].every((src) => fontPreloads.has(src)) && fontPreloads.has("data:font/woff2;base64," + embedded[0]?.[1]), rel + ' must preload the embedded display face and both external font faces');
  if (!is404) check(/<meta property="og:url" content="https:\/\/www\.zincdigital\.co\/[^"]*\/"/.test(html) || rel === 'index.html', rel + ' og:url is missing or lacks trailing slash');
}

// ---- homepage structure ----
const home = pages.find((p) => p.rel === 'index.html');
if (home) {
  const order = ['id="hero"', 'class="home-clients"', 'id="loop"', 'id="hz"', 'id="work"', 'id="uso"', 'id="services"', 'id="team"', 'id="notes"', 'id="inquiry"'];
  const pos = order.map((k) => home.html.indexOf(k));
  check(pos.every((p) => p >= 0), 'index.html is missing home sections: ' + order.filter((_, i) => pos[i] < 0).join(', '));
  check(pos.every((p, i) => i === 0 || p > pos[i - 1]), 'index.html home sections out of order');
  const directory = home.html.slice(pos[6],pos[7]);
  const featured = home.html.slice(pos[4],pos[6]);
  const hero = home.html.slice(pos[0],pos[1]);
  check(hero.includes('class="zn-inquiry"') && hero.includes('href="/contact/"'), 'home hero needs a direct inquiry link');
  for (const menu of ['serviceLinks', 'mobileServiceLinks']) {
    const links = home.html.split('id="'+menu+'"')[1]?.split('</ul>')[0] || '';
    check(home.html.includes('aria-controls="'+menu+'"') && SERVICE_SLUGS.every(s=>links.includes('href="/services/'+s+'/"')), 'incomplete service menu '+menu);
  }
  for (const s of SERVICE_SLUGS) check(directory.includes('href="/services/' + s + '/"'), 'home service directory is missing /services/' + s + '/');
  for (const s of ['meade-tractor','general-shale','summit-marine-development','us-oil-solutions']) check(featured.includes('href="/work/'+s+'/"'),'missing featured case '+s);
  check((home.html.match(/class="person"/g) || []).length === 7, 'index.html must render all 7 team members');
  check(home.html.includes('data-team'), 'index.html team grid lacks data-team (shuffle hook)');
}
const imageAttrs = tag => Object.fromEntries([...String(tag || '').matchAll(/([a-z][a-z\d:-]*)="([^"]*)"/gi)].map(m => [m[1], m[2]]));
// Homepage service lanes and Work use separate, approved hero artwork.
if (home) {
  check(home.html.includes('data-zn-lane'), 'homepage lacks its service-lane controls');
  // Preload must select the same responsive resource as the initially visible picture.
  const preload = imageAttrs(home.html.match(/<link[^>]*rel="preload"[^>]*as="image"[^>]*>/)?.[0]);
  const intelligencePicture = home.html.match(/data-zn-picture="intelligence"[^>]*>([\s\S]*?)<\/picture>/)?.[1] || '';
  const source = imageAttrs(intelligencePicture.match(/<source[^>]*>/)?.[0]);
  const image = imageAttrs(intelligencePicture.match(/<img[^>]*>/)?.[0]);
  check(!!source.srcset && preload.type === source.type && preload.imagesrcset === source.srcset && preload.imagesizes === source.sizes, 'homepage hero preload must match its initial picture format, srcset and sizes');
  check(image.loading === 'eager' && image.fetchpriority === 'high', 'homepage visible hero must remain eager/high priority');

  check((home.html.match(/<section[^>]*data-case-slider/g)||[]).length === 1, 'homepage must have one case slider');
  check(!home.html.includes('class="home-case-scenes"'), 'homepage has orphan case panels');
  const lanes = ['intelligence', 'build', 'demand'];
  const art = ['intelligence-forecast-wide', 'build-oil-wide', 'demand-shopping-wide'];
  const buttons = [...home.html.matchAll(/<button[^>]*data-zn-lane[^>]*>/g)].map(m => imageAttrs(m[0]));
  check(buttons.map(button => button['data-zn-lane']).join() === lanes.join() &&
    buttons.every((button, i) => button['aria-pressed'] === String(i === 0)), 'homepage must open with Intelligence, followed by Build and Demand');
  const demandCopy = text(home.html.match(/<div[^>]+id="zn-demand"[^>]*>([\s\S]*?)<\/div>/)?.[1] || '');
  check(['Meta', 'Google Search', 'Google Shopping', 'TikTok', 'ZINC Fusion Prediction'].every(term => demandCopy.includes(term)) &&
    /manage/i.test(demandCopy) && /optimize/i.test(demandCopy), 'Demand must describe paid campaign management and optimization with ZINC Fusion Prediction across all four channels');
  check(home.html.includes('data-zn-pause'), 'homepage lacks a rotation control');
  const frames = [...home.html.matchAll(/data-zn-picture="([^"]+)"([^>]*)>([\s\S]*?)<\/picture>/g)];
  check(frames.length === lanes.length && frames.every(([_, lane, attrs, picture], i) =>
    lane === lanes[i] && imageAttrs(attrs)['aria-hidden'] === String(i !== 0) && picture.includes(art[i] + '.')),
    'homepage copy controls and device artwork are out of sync');
  for (const scene of ['build-uos','demand-summit','intelligence-uos']) check(home.html.includes('data-scene="'+scene+'"'), 'homepage lacks approved mockup ' + scene);
  check(/class="band home-team"[\s\S]*?<details>[\s\S]*?<summary>[\s\S]*?data-team[\s\S]*?<\/details>/.test(home.html), 'full team roster must be closed by default and available without scripts');
  check(home.html.includes('href="/work/us-oil-solutions/#website"') && home.html.includes('href="/work/us-oil-solutions/#operations-app"'), 'homepage must keep U.S. Oil website and app destinations separate');
  for (const lane of laneNames) check(home.html.includes('href="' + workLanes[lane].path + '"'), 'homepage lacks ' + lane + ' lane link');
}
for (const lane of laneNames) {
  const data = workLanes[lane];
  const page = pages.find(p => p.rel === data.path.slice(1) + 'index.html');
  check(!!page, 'missing lane page ' + data.path);
  if (!page) continue;
  check((page.html.match(/data-lane-project(?:\s|>)/g) || []).length === data.projects.length, lane + ' is missing project entries');
  for (const project of data.projects) if (project.scene) check(page.html.includes('data-scene="'+project.scene+'"'), lane + ' lacks approved scene ' + project.scene);
  if (lane === 'Build') {
    const oilFeature = page.html.match(/<figure[^>]*data-scene="build-uos"[^>]*>([\s\S]*?)<\/figure>/)?.[1];
    check(oilFeature?.includes('build-oil-wide.'), 'Build feature must use the new U.S. Oil desktop and tablet artwork');
    const community = page.html.split('class="wl-community-grid"')[1] || '';
    check(community.includes('lampstand-preview-desktop.') && community.includes('Website upgrade in development'), 'Lampstand preview must be labeled as in development in the Build gallery');
  }
  check(page.html.includes('href="' + workLanes[data.next].path + '"'), lane + ' lacks next-lane link');
}
// ---- work + cases ----
const work = pages.find((p) => p.rel === 'work/index.html');
if (work) for (const s of CASE_SLUGS) check(hrefs(work.html).some(h => h.split('#')[0] === '/work/' + s + '/'), 'work/index.html is missing a link to /work/' + s + '/');
for (const s of CASE_SLUGS) {
  const p = pages.find((x) => x.rel === 'work/' + s + '/index.html');
  if (!p) continue;
  check(p.html.includes('data-case-hero="' + s + '"') && p.html.includes('data-case-mockup="' + s + '"') && p.html.includes('id="case-story"'), 'work/' + s + ' lacks the shared case-study layout');
  check(p.html.includes('data-case-footer="' + s + '"'), 'work/' + s + ' lacks the shared next-project navigation');
  const originalImageLink = p.html.match(/<a\b[^>]*data-viewer-original[^>]*>/)?.[0];
  check(originalImageLink && hrefs(originalImageLink).some(h => /\.(?:png|jpe?g|webp|avif)(?:\?|$)/i.test(h)), 'work/' + s + ' image viewer needs a crawlable image destination before interaction');
  if (!['bear-claw-usa','ballad-health','meade-tractor','general-shale'].includes(s)) check(p.html.includes('data-case-pages="' + s + '"'), 'work/' + s + ' lacks its detailed page presentation');
  for (const screenPage of caseScreens[s]?.pages || []) {
    for (const image of Object.values(screenPage.images)) check(p.html.includes(image + '.'), 'work/' + s + ' lacks its ' + screenPage.title + ' image: ' + image);
  }
  if (s === 'carla-funk-photography') {
    for (const id of ['website','upgrade','image-manager','identity']) check(p.html.includes('id="'+id+'"'), 'Carla lacks '+id);
  } else if (['meade-tractor','general-shale'].includes(s)) {
    check(p.html.includes(s+'-logo.'), s+' lacks its supplied logo');
    const art=s==='meade-tractor'?'meade-local-search':'shale-thin-brick-launch';
    check(p.html.includes('data-gallery-image') && p.html.includes(art+'.') && p.html.includes('property="og:image" content="'+SITE+'/_astro/'+art+'.'), s+' lacks the approved full-size illustration or social image');
    if(s==='meade-tractor') check(['23 dealerships','Google Maps','local SEO','meade-tractor-network.svg','Big Dealer Report'].every(k=>p.html.includes(k)), 'Meade needs the 23-location search and Maps story and historic map reference');
    else check(['Thin Brick','publication marketing','technical SEO','KPI reporting','The Foundry','thin-brick-illustration.'].every(k=>p.html.includes(k)), 'General Shale needs the launch work, reporting, product illustration and publication example');
    check(!p.html.includes('data-device-composition'), s+' SEO case must not imply website design work');
  } else if (s === 'ballad-health') {
    check(p.html.includes('ballad-logo.') && p.html.includes('https://www.balladhealth.org/'), 'Ballad lacks its supplied logo or official website link');
    check(!p.html.includes('data-device-composition'), 'Ballad SEO case must not imply website design work');
  } else if (['fraim-cawley-company','smoky-mountain-survival','andrew-neese','porsche-roanoke'].includes(s)) {
    for (const id of ['overview','website','website-details']) check(p.html.includes('id="'+id+'"'), s+' lacks '+id);
  } else if (s === 'las-vegas-safety') {
    for (const id of ['before-after','website','identity','catalog','production','flyers']) check(p.html.includes('id="'+id+'"') && p.html.includes('href="#'+id+'"'), 'LVS lacks linked section '+id);
    check(!p.html.includes('case-lvs-'), 'LVS must not present the later client refresh as ZINC work');
    check(p.html.includes('catalog-image preparation') && p.html.includes('no additional charge') && p.html.includes('launch collateral'), 'LVS lacks owner-confirmed production context');
  } else if (s === 'miami-tactical') {
    for (const id of ['overview','website','logo','design-details']) check(p.html.includes('id="' + id + '"') && p.html.includes('href="#' + id + '"'), 'Miami Tactical lacks linked section ' + id);
  } else if (s === 'felon-motorwerk') {
    for (const id of ['website','apparel','brand-creative','merchandise','shop-signage','around-the-shop']) check(p.html.includes('id="' + id + '"'), 'Felon lacks gallery ' + id);
    check((p.html.match(/data-apparel-item/g)||[]).length === 25, 'Felon must show 25 selected apparel designs');
  } else {
    check((s === 'bear-claw-usa' ? p.html.includes('id="bear-title"') : p.html.includes('id="case-title"')) && p.html.includes(['bear-claw-usa','zinc-fusion-v16'].includes(s) ? 'data-case-pages="' + s + '"' : s === 'the-lampstand-va' ? 'id="brand"' : 'id="cHz"'), 'work/' + s + ' lacks the opener or website screenshots');
    const nonprofit = ['the-lampstand-va', 'straight-street-ministries'].includes(s);
    check(nonprofit ? /\/ The mission/.test(p.html) && /\/ Our support/.test(p.html) : /\/ The situation/.test(p.html) && /\/ The approach/.test(p.html), 'work/' + s + ' lacks its mission/support or situation/approach sections');
  }
  if (s === 'bear-claw-usa') {
    for (const page of ['home','product','applications','about','quote']) for (const device of ['desktop','tablet','mobile']) {
      check(p.html.includes('bear-claw-' + page + '-' + device + '.'), 'Bear Claw lacks its ' + page + ' ' + device + ' screenshot');
    }
    check(!p.html.includes('Brand and collateral') && !p.html.includes('business-card') && !p.html.includes('Product packaging'), 'Bear Claw must not claim its existing identity or collateral as ZINC work');
    for (const image of ['package-pail','package-drum','package-tote','admin-leads','admin-lead']) check(p.html.includes('bear-claw-' + image + '.'), 'Bear Claw lacks its ' + image + ' image');
    check(p.html.includes('id="behind-the-website"'), 'Bear Claw lacks its Behind the website section');
  }
}
// ---- blog ----
const blog = pages.find((p) => p.rel === 'blog/index.html');
if (blog) { check((blog.html.match(/class="p-art"/g) || []).length === POST_SLUGS.length, 'blog/index.html should list every post in the filterable archive'); check(POST_SLUGS.every(s=>blog.html.includes('href="/blog/'+s+'/"')), 'blog/index.html must retain every article destination'); check(!blog.html.includes('aria-label="Service-aligned blog categories"') && !blog.html.includes('class="p-feat ') && !blog.html.includes('aria-label="Article guides"'), 'root archive must start with filters rather than upper navigation, featured or framework blocks'); check(blog.html.includes('data-blog-filters') && blog.html.includes('data-blog-topics'), 'blog/index.html lacks the filter controls'); }
for (const category of CATEGORY_SLUGS) {
  const p=pages.find(p=>p.rel==='blog/category/'+category+'/index.html');
  check(p?.html.includes('Service-aligned blog categories'),category+' lacks pillar category navigation');
  check(p?.html.includes('/services/'+category+'/'),category+' lacks its aligned service');
  check(!p?.html.includes('https://www.zincdigital.co/blog/category/\"'),category+' breadcrumb has a nonexistent intermediate page');
}
const hub=pages.find(p=>p.rel==='blog/build-a-content-hub-people-can-use/index.html');
for (const file of ['content-hub-workbook.pdf','content-hub-architecture.pdf']) {
  check(await exists(path.join(distDir,'downloads',file)),'missing built download '+file);
  check(hub?.html.includes('/downloads/'+file),'article lacks '+file);
}
for (const file of ['pillar-map.svg','link-plan.svg']) check(hub?.html.includes('/media/content-hub/'+file),'article lacks inline '+file);
const economics=pages.find(p=>p.rel==='blog/what-can-you-afford-to-spend-on-an-order/index.html');
for(const file of ['order-acquisition-calculator.xlsx','order-acquisition-worksheet.pdf']) {
  check(await exists(path.join(distDir,'downloads',file)),'missing built download '+file);
  check(economics?.html.includes('/downloads/'+file),'order article lacks '+file);
}
check(economics?.html.includes('/media/order-economics/spending-bridge.svg'),'order article lacks instructional diagram');
const shoppingGuide=pages.find(p=>p.rel==='blog/google-shopping-item-bids/index.html')?.html || '';
check(shoppingGuide.includes('/'+calculatorFile) && shoppingGuide.includes('/downloads/google-shopping-bidding-review.pdf'), 'Shopping guide lacks its downloads');
check(['calc','bid','incremental'].every(id=>shoppingGuide.includes('<form id="'+id+'"')), 'Shopping guide lacks a calculator');
const appsPage=pages.find(p=>p.rel==='blog/scope-first-business-app-workflow/index.html');
check(await exists(path.join(distDir,'downloads','service-visit-workflow.csv')) && appsPage?.html.includes('/downloads/service-visit-workflow.csv'),'missing Apps worksheet or link');
const managementGuide=pages.find(p=>p.rel==='blog/google-shopping-ad-management-2026/index.html')?.html || '';
check(managementGuide.includes('/'+managementFile) && managementGuide.includes('/downloads/shopping-management-review.pdf'), 'Shopping management guide lacks its downloads');
check(['unit','mix','change'].every(id=>managementGuide.includes('<form id="'+id+'"')), 'Shopping management guide lacks a calculator');
for (const [slug, {key, forms}] of Object.entries(guideConfigs)) {
  const file = 'downloads/' + key + '-tools.html';
  const offline = await readFile(path.join(distDir, file), 'utf8');
  const script = await readFile(path.join(distDir,'media',key+'-tools.js'), 'utf8');
  const guide = pages.find(p=>p.rel==='blog/'+slug+'/index.html')?.html || '';
  check(offline.includes('noindex,nofollow') && offline.includes('<script>'+script+'</script>'), 'Invalid offline tools for '+slug);
  check(guide.includes('/'+file) && guide.includes('/media/'+key+'-tools.js'), 'Missing calculator links for '+slug);
  for (const id of forms) check([guide,offline].every(s=>s.includes('<form id="'+id+'"')), 'Missing '+id+' form for '+slug);
}
const articleSocialImages = new Set();
for (const s of POST_SLUGS) {
  const p = pages.find((x) => x.rel === 'blog/' + s + '/index.html');
  if (!p) continue;
  check(/<article class="p-prose" data-source-id="\d+">[\s\S]*?<p(?: class="first")?>/.test(p.html), 'blog/' + s + ' does not render the article body');
  const sourceSection = p.html.match(/<section[^>]*data-article-sources[^>]*>([\s\S]*?)<\/section>/)?.[1];
  const authoredSources = p.html.match(/<h2[^>]*>Trusted Source Links<\/h2>\s*<ul>([\s\S]*?)<\/ul>/)?.[1];
  check(/<a\s[^>]*href="https:\/\/[^" ]+"/.test(sourceSection || authoredSources || ''), 'blog/' + s + ' lacks linked source references');
  check((p.html.match(/data-article-illustration/g)||[]).length===1 && !p.html.includes('p-article-figure'), 'blog/' + s + ' must have one studio illustration');
  check(p.html.includes('aria-label="Share this article"') && p.html.includes('data-author-card') && p.html.includes('data-share-url="' + SITE + '/blog/' + s + '/"'), 'blog/' + s + ' lacks sharing or author attribution');
  check(/class="p-article-hero"/.test(p.html) && /image\/avif/.test(p.html) && /image\/webp/.test(p.html), 'blog/' + s + ' lacks responsive article artwork');
  const primary=authoredArticles.find(article=>article.slug===s)?.primaryService;
  const hasPeers=authoredArticles.some(article=>article.slug!==s && article.primaryService===primary);
  check(!hasPeers || /<nav class="p-reading" aria-label="Related articles"/.test(p.html), 'blog/' + s + ' lacks a published reading path');
  const social = p.html.match(/property="og:image" content="([^"]+)"/)?.[1];
  check(!!social && !social.endsWith('/og/article.png') && !articleSocialImages.has(social), 'blog/' + s + ' lacks its own social artwork');
  if (social) articleSocialImages.add(social);
  check(/property="og:image:alt" content="[^"]+"/.test(p.html), 'blog/' + s + ' lacks descriptive image metadata');
  const ld = p.html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  if (ld) {
    const article = JSON.parse(ld)['@graph']?.find(node => node['@type'] === 'BlogPosting');
    check((article?.image === social || (article?.image?.['@id'] === SITE+'/blog/'+s+'/#primaryimage' && JSON.parse(ld)['@graph']?.find(node=>node['@type']==='WebPage')?.primaryImageOfPage?.url===social)) && article?.keywords?.length >= 3 && article?.articleSection, 'blog/' + s + ' article metadata disagrees with its image or topic');
  }
}
for (const category of CATEGORY_SLUGS) {
  const page = pages.find(p=>p.rel==='blog/category/'+category+'/index.html');
  if (page?.html.includes('Start with the framework')) check(/aria-label="Article guides"/.test(page.html), category+' lacks its guide navigation');
}
// ---- contact ----
const contact = pages.find((p) => p.rel === 'contact/index.html');
if (contact) { check(contact.html.includes('data-inquiry-form'), 'contact lacks the form'); check((contact.html.match(/<input\b[^>]*\bdata-service\b/g) || []).length === SERVICE_SLUGS.length, 'contact form should list every service as a checkbox'); }
// ---- redirects: an alias is never a real page (a redirect output file is allowed), and Vercel's route table,
// replayed in order up to the filesystem handler, answers it with one 301 to the case, with or without the slash ----
for (const f of ALIAS_FILES) if (htmlFiles.includes(f)) check((await readText(f)).includes('http-equiv="refresh"'), f + ' should be a redirect file, not a page');
const vercelConfig = JSON.parse((await readFile(path.join(root, '.vercel/output/config.json'), 'utf8').catch(() => 'null')) || 'null');
check(!!vercelConfig, '.vercel/output/config.json missing — build with the Vercel adapter first');
const firstRoute = (p) => { for (const r of vercelConfig?.routes || []) { if (r.handle) return null; if (!r.continue && r.src && new RegExp(r.src).test(p)) return r; } return null; };
for (const [from, to] of Object.entries(redirects)) for (const p of [from, from.replace(/\/$/, '')]) {
  const r = firstRoute(p);
  check(r?.status === 301 && r.headers?.Location === to, 'Vercel routes answer ' + p + ' with ' + (r ? r.status + ' ' + (r.headers?.Location || r.dest || '') : 'nothing before the filesystem') + ', expected 301 ' + to);
}
// ---- built CSS: no underline affordance, no stray color literals outside tokens is a src concern (see below) ----
const astroDir = path.join(distDir, '_astro');
if (await exists(astroDir)) for (const f of (await readdir(astroDir, { recursive: true })).filter((e) => e.endsWith('.css'))) check(!(await readFile(path.join(astroDir, f), 'utf8')).toLowerCase().includes('underline'), '_astro/' + f + ' contains "underline"');
// Page CSS is inlined (build.inlineStylesheets), so scan the <style> blocks too.
// Owner-approved BI design (15 Oct 2026): the emphasized heading uses an underline. Exempt only that exact rule on that route.
for (const { rel, html } of pages) for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) {
  const css = rel === 'services/business-intelligence/index.html'
    ? m[1].replace(/(^|[{}])\s*\.bi-platform\s+\.bi-underlined\s*\{[^{}]*\}/g, '$1')
    : m[1];
  check(!css.toLowerCase().includes('underline'), rel + ' has inline CSS containing "underline"');
}
// ---- src scans: banned abbreviation, section sign ----
const SRC_EXT = new Set(['.astro', '.ts', '.tsx', '.js', '.mjs', '.cjs', '.css', '.md', '.mdx', '.json']);
const PROVENANCE = /^\s*"(sourceTitle|sourceSlug|sourceUrl)"\s*:/;
const sectionSign = Buffer.from([0xc2, 0xa7]);
for (const e of await readdir(path.join(root, 'src'), { recursive: true })) {
  if (!SRC_EXT.has(path.extname(e))) continue;
  const file = path.join(root, 'src', e); let buf; try { buf = await readFile(file); } catch { continue; }
  let s = buf.toString('utf8');
  check(!BANNED_ABBREVIATION.test(s), 'src/' + e + ' contains the banned abbreviation for generative search');
  check(!buf.includes(sectionSign), 'src/' + e + ' contains the U+00A7 section-sign character');
  if (e !== path.join('styles', 'tokens.css') && e.endsWith('.css')) { /* colors allowed in site.css/home.css for shadows/alpha; tokens hold the palette */ }
}
// ---- JS budget: 15 KB gzip per page, unchanged from the preview gate (external + inline, de-duplicated) ----
const JS_BUDGET = 15360; const cache = new Map(); // first-party only: external scripts (e.g. googletagmanager.com) are not counted
const readJs = async (src) => { const c = src.split('?')[0]; if (cache.has(c)) return cache.get(c); let t = null; try { t = await readFile(path.join(distDir, c.replace(/^\//, '')), 'utf8'); } catch {} cache.set(c, t); return t; };
for (const { rel, html } of pages) {
  const chunks = []; const seen = new Set();
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) { const b = m[1].trim(); if (b && !/application\/ld\+json/.test(m[0])) chunks.push(Buffer.from(b)); }
  const queue = Array.from(html.matchAll(/<script[^>]+src="([^"]+)"[^>]*>/g), (m) => m[1]).filter((s) => s.startsWith('/'));
  while (queue.length) { const src = queue.shift(); const c = src.split('?')[0]; if (seen.has(c)) continue; seen.add(c); const t = await readJs(c); if (t == null) { fail(rel + ' references script ' + src + ' which does not exist'); continue; } chunks.push(Buffer.from(t)); const dir = path.posix.dirname(c); for (const imp of t.matchAll(/import\s*(?:[^'"]*?from\s*)?["']([^"']+)["']/g)) { const sp = imp[1]; if (sp.startsWith('.') || sp.startsWith('/')) queue.push(sp.startsWith('/') ? sp : path.posix.normalize(path.posix.join(dir, sp))); } }
  const bytes = chunks.reduce((n, b) => n + gzipSync(b).length, 0);
  check(bytes <= JS_BUDGET, rel + ' ships ' + bytes + ' gzip bytes of script, over ' + JS_BUDGET);
}

// The approved Work hero is a separate showcase. Its selectors must not
// duplicate, remove or reorder the actual client cards below it.
if (work) {
  const html = work.html.match(/<section id="work-showcase"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
  const featured = ['bear-claw-usa', 'carla-funk-photography', 'the-lampstand-va'];
  const targets = [...html.matchAll(/data-path="\/work\/([^"/]+)\/"/g)].map(match => match[1]);
  check(targets.join() === featured.join(), 'Work showcase must lead with Bear Claw, then Carla Funk and The Lampstand');
  check(html.includes('href="/work/bear-claw-usa/"') && html.includes('href="#selected-projects"') && html.includes('All ' + clientOrder.length + ' projects'), 'Work needs a direct case link and an accurate gallery link without JavaScript');
  for (const screen of ['bear-claw-hero', 'carla-home-live', 'lampstand-preview']) {
    check(['desktop', 'mobile'].every(device => html.includes('/_astro/' + screen + '-' + device + '.')), 'Missing Work device pair for ' + screen);
  }
  const preload = imageAttrs(work.html.match(/<link[^>]*rel="preload"[^>]*as="image"[^>]*>/)?.[0]);
  const source = imageAttrs(html.match(/<source[^>]*>/)?.[0]);
  check(!!source.srcset?.includes('/_astro/bear-claw-hero-desktop.') && preload.type === source.type &&
    preload.imagesrcset === source.srcset && preload.imagesizes === source.sizes, 'Preload only the first Work monitor with its actual responsive sizes');
  check((html.match(/fetchpriority="high"/g) || []).length === 2, 'Only the visible Work device pair should be high priority');
  const gate = html.match(/<script>([\s\S]*?)<\/script>/);
  const scriptPolicy = work.html.match(/<meta http-equiv="content-security-policy"[^>]+?\bscript-src ([^;"]+)/)?.[1];
  check(gate && gate.index < html.indexOf('class="wk-reel"') &&
    scriptPolicy?.includes("'sha256-" + createHash('sha256').update(gate[1]).digest('base64') + "'"),
    'Work must allow the script that prioritizes the visible screens before parsing the reel');
  const screens = [...html.matchAll(/<picture>([\s\S]*?)<\/picture>/g)].slice(0, 6);
  check(screens.length === 6 && screens.every(([, picture], i) => {
    const screen = imageAttrs(picture.match(/<source[^>]*>/)?.[0]);
    const img = imageAttrs(picture.match(/<img[^>]*>/)?.[0]);
    const monitor = i < 3;
    const widths = [...(screen.srcset || '').matchAll(/ (\d+)w/g)].map(match => match[1]);
    return widths.join() === (monitor ? '960,1440,1920,2560,2880' : '390,780') &&
      screen.sizes === (monitor ? '(max-width: 820px) 99vw, 66vw' : '(max-width: 820px) 27vw, 18vw') &&
      img.loading === (i % 3 === 0 ? 'eager' : 'lazy') && img.fetchpriority === (i % 3 === 0 ? 'high' : 'low');
  }), 'Keep the original Work resolution on all six screens and reserve early loading for the first pair');
}

// Reconciled client grouping: one card per client, complete links and one next-project loop.
const overview = pages.find(p => p.rel === 'work/index.html')?.html || '';
const listedClients = [...overview.matchAll(/data-client="([^"]+)"/g)].map(m => m[1]);
check(JSON.stringify(listedClients) === JSON.stringify(clientOrder), 'Work must list each current client once, in portfolio order');
for (const [i, [slug, image]] of [['meade-tractor','meade-local-search'],['general-shale','shale-thin-brick-launch']].entries()) {
  const card = overview.split('data-client="'+slug+'"')[1]?.split('</article>')[0];
  check(listedClients[i] === slug && card?.includes(image + '.') && card.includes('href="/work/'+slug+'/"'), 'Work needs '+slug+' with its case illustration in position '+(i+1));
}
for (const slug of clientOrder) {
  const page = pages.find(p => p.rel === 'work/'+slug+'/index.html')?.html || '';
  check(page.includes('data-case-number'), slug+' lacks the approved large numbered-circle treatment');
  const footer = page.match(/<footer[^>]*data-case-footer[^>]*>([\s\S]*?)<\/footer>/)?.[1] || '';
  check(footer.includes('href="/work/'+nextClient(slug)+'/"'), slug+' has an incorrect next-project destination');
  for (const entry of workFor(slug)) {
    check(overview.includes('href="'+entry.href+'"'), slug+' lacks an engagement link on Work');
    check(page.includes('href="'+entry.href+'"'), slug+' lacks an engagement link in its rail');
    const anchor = entry.href.split('#')[1];
    if(anchor) check(page.includes('id="'+anchor+'"'), slug+' engagement points to missing section '+anchor);
  }
}
check(overview.includes('"@type":"ItemList"'), 'Work lacks its portfolio ItemList');
check(fusion.includes('"name":"ZINC Fusion v16"'), 'Fusion application schema must retain its registered product name');

// Summit's later website belongs to a different provider. Keep portfolio imagery tied to ZINC's retained work.
const summitPage=pages.find(p=>p.rel==='work/summit-marine-development/index.html')?.html||'';
check(summitPage.includes('The ZINC-built website.')&&summitPage.includes('Past engagement'),'Summit must identify its retained ZINC-built website and past engagement');
check(!/case-smd-(?:home|seawalls|docks)/.test(summitPage),'Summit must not present later non-ZINC website captures as ZINC work');
check(!/href=["']https:\/\/summitmarinedevelopment[.]com/.test(summitPage),'Summit portfolio must not link its later website as the ZINC-built project');

// Rejected Summit studio scenes must not return through shared homepage/service/lane rendering.
for (const {rel,html} of pages) check(!/demand-summit(?:-wide)?[.]/.test(html),rel+' must not render the rejected Summit scene');

// ---- headers in markup: Astro's hashed CSP meta policy on every page (frame-ancestors is a vercel.json header) ----
for (const { rel, html } of pages) {
  const policy = html.match(/<meta http-equiv="content-security-policy" content="([^"]*)"/)?.[1] || '';
  const scripts = policy.match(/(?:^|;)\s*script-src ([^;]+)/)?.[1] || '';
  const privacy=trackingPrivacyScript();
  check(html.includes(privacy)&&scripts.includes('sha256-'+createHash('sha256').update(privacy).digest('base64')),rel+' lacks the privacy bootstrap or its exact CSP hash');
  check(scripts.includes("'self'") && scripts.includes("'sha256-") && !/'unsafe-inline'|'unsafe-eval'/.test(scripts), rel + ' lacks a hashed script policy without unsafe-inline or unsafe-eval');
}

// ---- owner, 1 January 2027: a page hero may not repeat as the first image below it ----
const imageKey = (tag) => (tag.match(/\/_astro\/([^".\s]+)\.[A-Za-z0-9_-]+\./) || tag.match(/src="(?:[^"]*\/)?([^"\/]+)\.[a-z0-9]+"/i) || [])[1]?.replace(/-(?:presentation|white-devices)$/, '');
for (const { rel, html } of pages.filter((p) => /^work\/./.test(p.rel))) {
  const main = html.split(/<main\b/)[1]?.split('</main>')[0] || '';
  const split = main.search(/id="case-story"|id="lane-projects"/);
  if (split < 0) continue;
  const images = (part) => [...part.matchAll(/<img\b[^>]*>/g)].map((m) => imageKey(m[0])).filter(Boolean);
  const hero = images(main.slice(0, split)), first = images(main.slice(split))[0];
  check(hero.length > 0, rel + ' has no hero image before its content');
  check(!first || !hero.includes(first), rel + ' repeats its hero image as the first image below it (' + first + ')');
}

// ---- secrets (R15.2): nothing in the static output may look like a credential ----
// A Supabase JWT is a secret unless its role is anon (the anon key is public by design).
const SECRET_PATTERNS = [
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['Supabase secret key', /\bsb_secret_[A-Za-z0-9_-]{16,}/],
  ['Anthropic API key', /\bsk-ant-[A-Za-z0-9_-]{20,}/],
  ['OpenAI API key', /\bsk-(?:proj-|svcacct-|admin-)?[A-Za-z0-9_-]{32,}/],
  ['Resend API key', /\bre_[A-Za-z0-9]{8,}_[A-Za-z0-9]{16,}/],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}/],
  ['Google OAuth client secret', /\bGOCSPX-[A-Za-z0-9_-]{20,}/],
  ['AWS access key', /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{50,})/],
  ['Slack token', /\bxox[abprs]-[A-Za-z0-9-]{10,}/],
  ['secret variable with a value', /\b(?:SUPABASE_SERVICE_ROLE|SMTP_PASS|INQUIRY_HASH_SALT|OPENAI_API_KEY|ANTHROPIC_API_KEY|RESEND_API_KEY|CODEX_BRIDGE_TOKEN|VERCEL_BYPASS_SECRET)["']?\s*[:=]\s*["']?[A-Za-z0-9_\-./+]{12,}/],
];
const jwtRole = (payload) => { try { return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')).role; } catch { return undefined; } };
const TEXT_FILE = /\.(?:html|js|mjs|cjs|css|json|txt|xml|svg|map|webmanifest|md)$/;
for (const rel of (await readdir(distDir, { recursive: true })).filter((f) => TEXT_FILE.test(f)).sort()) {
  const body = await readFile(path.join(distDir, rel), 'utf8');
  for (const [name, re] of SECRET_PATTERNS) if (re.test(body)) fail('dist/client/' + rel + ' contains what looks like a secret (' + name + ')');
  for (const m of body.matchAll(/\beyJ[A-Za-z0-9_-]{8,}\.(eyJ[A-Za-z0-9_-]{8,})\.[A-Za-z0-9_-]{8,}/g)) if (jwtRole(m[1]) !== 'anon') fail('dist/client/' + rel + ' contains a JWT with role ' + (jwtRole(m[1]) ?? 'unknown') + ' (only the anon key may ship)');
}

if (failures.length) { console.error('check-site.mjs: ' + failures.length + ' failure(s):'); for (const f of failures) console.error('  - ' + f); process.exitCode = 1; }
else console.log('check-site.mjs: all checks passed across ' + htmlFiles.length + ' HTML file(s)');
