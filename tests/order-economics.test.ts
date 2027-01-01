import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {extractText} from 'unpdf';
import {articleFeatures} from '../src/data/article-features.ts';
import {renderArticleMarkdown} from '../src/lib/markdown.ts';
import {articleSources} from '../src/data/article-sources.ts';

const post=articleFeatures.find(p=>p.slug==='what-can-you-afford-to-spend-on-an-order')!;
test('order economics article uses Kirk, original example and complete sign-off',()=>{
  assert.equal(post.authorName,'Kirk Musick, MS, MBA');
  assert.equal(post.authorId,1);
  assert.deepEqual(post.related,['shopify','shopping-ads','business-intelligence']);
  assert.equal(post.markdown.trim(),readFileSync(new URL('../docs/editorial/articles/'+post.slug+'.md',import.meta.url),'utf8').trim());
  assert.deepEqual([...post.markdown.matchAll(/^\d+\. \*\*([^*]+)\.\*\*/gm)].map(m=>m[1]),
    ['Scope','Order quality','Revenue','Returns','Costs','Recovery','Acquisition','Denominators','Allowance','Reconciliation','Downside','Ownership']);
  assert.match(post.markdown,/store and the figures are fictional/);
  assert.match(post.markdown,/kept client figures out of the example/);
  assert.match(post.markdown,/12 refunds, eight units back and \$800/);
  const tools=readFileSync(new URL('../public/downloads/order-acquisition-tools.html',import.meta.url),'utf8');
  const inputs=Object.fromEntries([...tools.matchAll(/<input [^>]*name="([^"]+)"[^>]*value="([\d.]+)"/g)].map(m=>[m[1],Number(m[2])]));
  const orders=inputs['customers-0'];
  assert.equal(inputs['margin-2'] * orders, 8*90+4*20);
  assert.equal(inputs['margin-4'] * orders, 34*orders-(5*34+30));
  assert.match(post.markdown,/fully refunded order remains/);
  assert.match(post.markdown,/\$86 − \$50 − \$6 − \$12 = \$18/);
  assert.ok(articleSources(post).length===9);
});
test('promised worksheet has all twelve sign-offs, real form fields and eight pages',async()=>{
  const bytes=readFileSync(new URL('../public/downloads/order-acquisition-worksheet.pdf',import.meta.url));
  const result=await extractText(new Uint8Array(bytes),{mergePages:true});
  assert.equal(result.totalPages,8);
  for(const title of ['Scope','Revenue','Recovery','Denominators','Reconciliation','Ownership']) assert.ok(result.text.includes(title));
  const raw=bytes.toString('latin1');
  assert.match(raw,/\/AcroForm/);
  for(let i=1;i<=12;i++) assert.ok(raw.includes('check_'+i+'_Pass')&&raw.includes('check_'+i+'_Fix')&&raw.includes('check_'+i+'_N/A'));
  assert.match(result.text,/It does not calculate/);
  assert.match(result.text,/four price matches at \$20 total \$800/);
  const xlsx=readFileSync(new URL('../public/downloads/order-acquisition-calculator.xlsx',import.meta.url));
  assert.equal(xlsx.subarray(0,2).toString(),'PK');
});
test('instructional cost bridge has exact dimensions and accessible static content',()=>{
  const href='/media/order-economics/spending-bridge.svg';
  const svg=readFileSync(new URL('../public'+href,import.meta.url),'utf8');
  assert.match(svg,/<title/);assert.match(svg,/<desc/);
  assert.doesNotMatch(svg,/<script|onload=|javascript:/i);
  assert.ok(renderArticleMarkdown(post.markdown).html.includes('width="560" height="930"'));
  assert.match(svg,/\$86/);assert.match(svg,/\$18/);
});
