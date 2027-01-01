import { defineConfig, fontProviders } from 'astro/config';
import vercel from '@astrojs/vercel';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { retiredArticlePaths } from './src/data/retired-articles.ts';
import { redirects, retiredPaths } from './src/data/redirects.ts';
import { adminThemeHash } from './src/lib/admin-theme.ts';
import {analyticsEnabled, googleTagScript, clarityScript} from './src/lib/analytics.ts';
import {generateAgentContent} from './scripts/generate-agent-content.mjs';
import {markdownRoutes} from './src/lib/agent-content.ts';
import {createHash} from 'node:crypto';
import {trimHomeStyles} from './src/lib/home-styles.ts';

const analytics = analyticsEnabled(process.env.PUBLIC_ANALYTICS, process.env.VERCEL_ENV);
const analyticsHash = 'sha256-' + createHash('sha256').update(googleTagScript(process.env.PUBLIC_ADS_CONVERSION_LABEL)).digest('base64');

const fontFamilies = [
  { name: 'Manrope', cssVariable: '--font-display', provider: fontProviders.fontsource(), weights: [800], styles: ['normal'], subsets: ['latin'], fallbacks: ['sans-serif'] },
  { name: 'DM Sans', cssVariable: '--font-body', provider: fontProviders.google(), weights: [400], styles: ['normal'], subsets: ['latin'], fallbacks: ['sans-serif'] },
  { name: 'IBM Plex Sans', cssVariable: '--font-mono', provider: fontProviders.google(), weights: [400], styles: ['normal'], subsets: ['latin'], fallbacks: ['sans-serif'] },
];

// Keep interior layouts out of the first response without changing any other route.
const homeStyles = { name: 'zinc-home-styles', hooks: { 'astro:build:generated': async ({ dir }) => {
  const file = new URL('index.html', dir);
  const original = await readFile(file, 'utf8');
  const optimized = trimHomeStyles(original);
  if (optimized !== original) await writeFile(file, optimized);
} } };

// Every page uses the three configured faces: embedded display, preloaded body and mono.
const expectedWoff2 = fontFamilies.length;
const completeFonts = { name: 'zinc-complete-font-output', hooks: { 'astro:build:done': async ({ dir }) => {
  const fontsDir = new URL('_astro/fonts/', dir);
  const fonts = await readdir(fontsDir);
  const woff2Count = fonts.filter((n) => n.endsWith('.woff2')).length;
  if (woff2Count !== expectedWoff2) throw new Error('FONT_OUTPUT_INCOMPLETE: generated font count ' + woff2Count + ' differs from expected ' + expectedWoff2 + ' in ' + fontsDir);
  for (const entry of await readdir(dir, { recursive: true })) {
    if (!entry.endsWith('.html')) continue;
    const html = await readFile(new URL(entry, dir), 'utf8');
    // This download must work without a connection. All three faces travel with it.
    if (entry === 'downloads/shopping-bid-calculator.html' || entry === 'downloads/shopping-management-calculators.html' || /^downloads\/[a-z-]+-tools\.html$/.test(entry)) {
      const faces = [...html.matchAll(/@font-face\{font-family:([^;]+);src:url\(data:font\/woff2;base64,([^)]+)\)/g)];
      const names = new Set(faces.map(match => match[1]));
      if (faces.length !== 3 || !['Manrope','DM','Plex'].every(name => names.has(name)) ||
          faces.some(match => Buffer.from(match[2], 'base64').toString('ascii',0,4) !== 'wOF2')) {
        throw new Error('FONT_OUTPUT_INCOMPLETE: the offline calculator needs all three embedded fonts');
      }
      continue;
    }
    const flat = html.replaceAll('"', '');
    // The compact homepage face has its own family name under the SIL license.
    const labels = entry === 'index.html' && html.match(/@font-face\{font-family:"ZINC Labels-home";src:url\("(\/_astro\/zinc-labels-400\.[^"/]+\.woff2(?:\?[^"]*)?)"\)/);
    if (labels) {
      const actual = await readFile(new URL(labels[1].split('?')[0].slice(1), dir));
      const expected = await readFile(new URL('src/assets/fonts/zinc-labels-400.woff2', projectRoot));
      if (!actual.equals(expected)) throw new Error('FONT_OUTPUT_INCOMPLETE: incorrect home label face');
    }
    const missing = fontFamilies.filter((f) => {
      const family = labels && f.cssVariable === '--font-mono' ? 'ZINC Labels' : f.name;
      return !flat.includes(f.cssVariable + ':' + family + '-');
    });
    if (missing.length) throw new Error('FONT_OUTPUT_INCOMPLETE: ' + entry + ' is missing declared families: ' + missing.map((f) => f.name).join(', '));
    const sources = new Set(Array.from(html.matchAll(/url\("([^"]+\.woff2(?:\?[^"]*)?)"\)/g), (m) => m[1]));
    const preloads = Array.from(html.matchAll(/<link[^>]+rel="preload"[^>]+as="font"[^>]*>/g));
    for (const source of sources) { const bytes = await readFile(new URL(source.split('?')[0].replace(/^\//, ''), dir)); if (bytes.toString('ascii', 0, 4) !== 'wOF2') throw new Error('FONT_OUTPUT_INCOMPLETE: invalid font file ' + source + ' in ' + entry); }
    const preloadSources = new Set(preloads.map((tag) => tag[0].match(/href="([^"]+)"/)?.[1]));
    const embedded = [...html.matchAll(/url\("data:font\/woff2;base64,([^"\)]+)"\)/g)];
    if (embedded.length !== 1 || Buffer.from(embedded[0][1], "base64").toString("ascii",0,4) !== "wOF2") throw new Error("FONT_OUTPUT_INCOMPLETE: " + entry + " must embed the critical display face");
    if (sources.size !== expectedWoff2 - 1) throw new Error('FONT_OUTPUT_INCOMPLETE: ' + entry + ' has ' + sources.size + ' external woff2 sources, expected ' + (expectedWoff2 - 1));
    if (preloads.length !== expectedWoff2 || preloadSources.size !== expectedWoff2 || [...sources].some((source) => !preloadSources.has(source)) || !preloadSources.has('data:font/woff2;base64,' + embedded[0][1])) throw new Error('FONT_OUTPUT_INCOMPLETE: ' + entry + ' must preload the embedded display face and both external font faces');
  }
} } };

// @astrojs/vercel writes each redirect as `^/path$` after its own 308 to the slashed URL, so with
// trailingSlash 'always' the 308 wins and the redirect never matches (known Astro/Vercel issue). The adapter
// runs its build:done hook first, so rewrite its redirect routes here: match with or without the trailing
// slash, ahead of the 308. check-site.mjs replays the route table to prove each alias lands in one hop.
let projectRoot;
let publicAgentPaths=[];
const vercelRedirects = { name: 'zinc-vercel-redirects', hooks: {
  'astro:config:done': ({ config }) => { projectRoot = config.root; },
  'astro:build:generated': async ({dir}) => {publicAgentPaths=await generateAgentContent(dir);},
  'astro:build:done': async () => {
    const file = new URL('.vercel/output/config.json', projectRoot);
    const cfg = JSON.parse(await readFile(file, 'utf8'));
    const isRedirect = (r) => r.status >= 301 && r.status <= 308 && r.headers?.Location && /^\^\/[^()]*\$$/.test(r.src);
    const redirects = cfg.routes.filter(isRedirect).map((r) => ({ ...r, src: r.src.replace(/\/?\$$/, '/?$') }));
    const rest = cfg.routes.filter((r) => !isRedirect(r));
    const at = rest.findIndex((r) => r.status === 308);
    const escape = (path) => path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const gone = [...retiredArticlePaths, ...retiredPaths].map((path) => ({src: '^' + escape(path.replace(/\/$/, '')) + '/?$', dest: '/404.html', status: 410, headers: {'X-Robots-Tag':'noindex, nofollow'}}));
    rest.splice(at < 0 ? 0 : at, 0, ...redirects, ...gone, ...markdownRoutes(publicAgentPaths));
    await writeFile(file, JSON.stringify({ ...cfg, routes: rest }, null, 2));
  },
} };

export default defineConfig({
  site: 'https://www.zincdigital.co',
  output: 'static',
  trailingSlash: 'always',
  // Inline the page CSS: two render-blocking stylesheet requests delayed first paint and LCP on mobile.
  build: { inlineStylesheets: 'always' },
  integrations: [homeStyles, completeFonts, vercelRedirects],
  // Astro bundles the on-demand routes together. Allow the bounded weekly crawl + High-effort review.
  adapter: vercel({maxDuration:600}),
  fonts: fontFamilies,
  // Hashed script-src and style-src meta policy on every page. The Design's markup carries inline style
  // attributes, so style-src-attr allows those only; scripts stay hash-only. frame-ancestors is a header
  // (vercel.json), since browsers ignore it in a meta policy. Register hashes before SSR headers stream.
  security: { csp: { scriptDirective: { hashes: [adminThemeHash, ...(analytics ? [analyticsHash, 'sha256-' + createHash('sha256').update(clarityScript()).digest('base64')] : [])], resources: ["'self'", ...(analytics ? ['https://www.googletagmanager.com', 'https://www.googleadservices.com', 'https://www.google.com'] : [])] }, styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] } } },
  redirects: Object.fromEntries(Object.entries(redirects).map(([from, to]) => [from, { status: 301, destination: to }])),
});
