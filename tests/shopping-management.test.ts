import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { extractText } from 'unpdf';
import { authoredArticles } from '../src/data/article-library.ts';
import { guideFor } from '../src/data/blog-strategy.ts';
import { renderArticleMarkdown } from '../src/lib/markdown.ts';

const post = authoredArticles.find(p => p.slug === 'google-shopping-ad-management-2026')!;
const download = (name: string) => readFileSync(new URL('../public/downloads/' + name, import.meta.url));

test('Shopping management keeps its commerce pillar, analytical byline and bidding path', () => {
  assert.equal(post.authorName, 'Kirk Musick, MS, MBA');
  assert.equal(post.primaryService, 'shopping-ads');
  assert.equal(guideFor(post.slug)?.id, 'commerce');
  for (const path of ['/services/shopping-ads/', '/blog/category/shopping-ads/', '/blog/google-shopping-item-bids/']) {
    assert.ok(post.markdown.includes('](' + path + ')'), path);
  }
  assert.ok(post.markdown.includes('fictional'));
  assert.ok(renderArticleMarkdown(post.markdown).html.includes('BAG-01-TAN'));
});

test('the eight illustrated steps match the worksheet and offline tools', async () => {
  const steps = post.markdown.split(/^## /m).slice(1);
  assert.equal(steps.length, 8);
  steps.forEach((step, i) => {
    assert.ok(step.startsWith((i + 1) + '. '));
    assert.ok(step.includes('/media/shopping-management/0' + (i + 1) + '-'));
  });
  const file = download('shopping-management-calculators.html').toString();
  for (const [i, id] of [[4, 'unit'], [6, 'mix'], [7, 'change']] as const) {
    assert.ok(steps[i - 1].includes('<!-- ' + id + ' -->'));
    assert.ok(file.includes('<form id="' + id + '"'));
    assert.ok(file.includes('Worksheet / Step ' + i));
  }
  assert.equal(file.match(/<form /g)?.length, 3);
  const inputs = Object.fromEntries([...file.matchAll(/<input [^>]*name="([^"]+)"[^>]*value="([\d.]+)"/g)].map(m => [m[1], Number(m[2])]));
  const spend = inputs.newSpend - inputs.oldSpend;
  const extraBlack = inputs.newBlack - inputs.oldBlack;
  assert.equal(inputs.newTan, inputs.oldTan);
  assert.equal(spend, 6000);
  assert.equal(extraBlack * inputs.black / spend, 4);
  assert.equal(extraBlack * (inputs.black - inputs.blackCosts) - spend, -1200);
  assert.ok(post.title.includes('$6,000'));
  assert.ok(post.markdown.includes('| Ad spend | $18,000 | $24,000 |'));
  for (const id of ['mix-6', 'change-11']) {
    assert.ok(file.includes('<label for="' + id + '">Required for overhead and profit</label>'));
  }
  assert.doesNotMatch(file, /<(?:script|img|link) [^>]*(?:href|src)="https?:/);
  const bytes = download('shopping-management-review.pdf');
  const pdf = await extractText(new Uint8Array(bytes), { mergePages: true });
  assert.equal(pdf.totalPages, 8);
  assert.ok(bytes.includes('/AcroForm'));
  for (const text of ['Calculator 1'.toUpperCase(), '$24,000', '$6,000', '$1,200', '$2,800', 'Target ROAS']) assert.ok(pdf.text.includes(text), text);
});
