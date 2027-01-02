import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {canUseHomeFonts, canUseWorkDisplay} from '../src/lib/home-fonts.ts';
import {trimHomeStyles} from '../src/lib/home-styles.ts';

test('homepage font subsets cover headings and labels, never restrict body copy', () => {
  assert.ok(canUseHomeFonts('<h2>&lt;insights<span>.py</span>/&gt;</h2><a class="zn-inquiry">Start an inquiry</a>'));
  assert.ok(canUseHomeFonts('<div class="lab">December 11, 2026 · Build</div><p>São Paulo — 48%</p>'));
  assert.ok(canUseHomeFonts('<a class="note"><h3>What’s new in 2027?</h3></a>'));
  for (const html of [
    '<h3><a>Caf&eacute;</a></h3>', '<div class="person-n">Zoë</div>',
    '<h2>Work 2027</h2>', '<a class="note"><span class="lab">Québec</span></a>',
    '<button><span>Next →</span></button>',
  ]) assert.equal(canUseHomeFonts(html), false, html);
});

test('Work preserves display type for digits and falls back for new characters in project names', () => {
  assert.ok(canUseWorkDisplay('<h1>Work<span>.</span></h1><h2>ZINC Fusion v16</h2><strong>Carla Funk Photography</strong><p>Web + photo</p>'));
  assert.equal(canUseWorkDisplay('<h2><span>Montr&eacute;al</span></h2>'), false);
  assert.equal(canUseWorkDisplay('<button><strong>Studio № 4</strong></button>'), false);
});

const hash = (css: string) => 'sha256-' + createHash('sha256').update(css).digest('base64');
const page = (css: string) => `<meta http-equiv="content-security-policy" content="script-src 'self';style-src 'self' '${hash(css)}'"><style>${css}</style><main class="zn-hero p-title"></main>`;

test('home CSS keeps shared rules, active classes, form states, fonts and policy intact', () => {
  const kept = '.zn-hero{display:grid}.p-title{margin:0}.p-err{color:red}.c-archive,.nav{color:white}@font-face{font-family:Demo;src:local(Arial)}';
  const unused = '.p-intro{margin:8px}@media(max-width:640px){#zsRoot .btn,.c-facts{display:none}}';
  assert.equal(trimHomeStyles(page(kept + unused)), page(kept));
  assert.equal(trimHomeStyles(page(kept)), page(kept));
  assert.throws(() => trimHomeStyles('<style>' + kept + unused + '</style>'), /policy/i);
});
