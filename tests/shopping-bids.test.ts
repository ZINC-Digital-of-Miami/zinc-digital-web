import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { extractText } from 'unpdf';
import { authoredArticles } from '../src/data/article-library.ts';
import { articleSources } from '../src/data/article-sources.ts';
import { guideFor, readingPath } from '../src/data/blog-strategy.ts';
import { renderArticleMarkdown } from '../src/lib/markdown.ts';

const post = authoredArticles.find(p => p.slug === 'google-shopping-item-bids')!;
const download = (name:string) => readFileSync(new URL('../public/downloads/'+name,import.meta.url));

test('the item bidding guide belongs to Shopping, with two contextual return paths', () => {
  assert.equal(post.authorName, 'Jaymie Wilhoit');
  assert.equal(post.primaryService, 'shopping-ads');
  assert.equal(post.layer,'Demand');
  assert.equal(guideFor(post.slug)?.id, 'commerce');
  assert.equal(articleSources(post).length, 17);
  for (const slug of ['google-shopping-ad-management-2026','what-can-you-afford-to-spend-on-an-order']) {
    assert.ok(post.markdown.includes('](/blog/'+slug+'/)'));
    assert.ok(authoredArticles.find(p => p.slug === slug)?.markdown.includes('](/blog/'+post.slug+'/)'));
  }
  assert.ok(readingPath(post.slug,authoredArticles).every(p => p.primaryService === post.primaryService));
});

test('the eight steps, three calculator positions and eight fillable pages agree', async () => {
  const parts = post.markdown.split(/^## /m).slice(1);
  assert.equal(parts.length, 8);
  parts.forEach((step,i) => {
    assert.ok(step.startsWith((i+1)+'. '));
    assert.ok(step.includes('/media/shopping-bids/0'+(i+1)+'-'));
  });
  assert.equal(renderArticleMarkdown(post.markdown).html.match(/<table /g)?.length,6);
  const file=download('shopping-bid-calculator.html').toString();
  for (const [i,slot,id] of [[2,'economics','calc'],[3,'bid','bid'],[5,'incremental','incremental']] as const) {
    assert.ok(parts[i-1].includes('<!-- '+slot+' -->'));
    assert.ok(file.includes('<form id="'+id+'"'));
    assert.ok(file.includes('Worksheet / Step '+i));
  }
  assert.equal(file.match(/<form /g)?.length,3);
  assert.doesNotMatch(file,/<(?:script|img|link) [^>]*(?:href|src)="https?:/);
  const bytes=download('google-shopping-bidding-review.pdf');
  const result=await extractText(new Uint8Array(bytes),{mergePages:true});
  assert.equal(result.totalPages,8);
  assert.ok(bytes.includes('/AcroForm'));
  for (const label of ['Test cost limit','Rollback bid','DAILY AUDIT','0.32×','Target ROAS']) {
    assert.ok(result.text.includes(label), label);
  }
});
