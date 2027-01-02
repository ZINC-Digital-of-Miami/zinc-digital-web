import {test} from 'node:test';
import assert from 'node:assert/strict';
import {renderArticleMarkdown} from '../src/lib/markdown.ts';

test('article contents link to unique rendered headings with readable labels',()=>{
  const result=renderArticleMarkdown('## Read **the evidence** &amp; verify\n\nText.\n\n## Read **the evidence** &amp; verify');
  assert.deepEqual(result.sections,[{id:'article-section-0',label:'Read the evidence & verify'},{id:'article-section-1',label:'Read the evidence & verify'}]);
  for(const section of result.sections)assert.ok(result.html.includes('id="'+section.id+'"'));
});

test('article navigation preserves the Markdown sanitization boundary',()=>{
  const result=renderArticleMarkdown('## Useful [link](javascript:alert(1))\n\n<script>alert(1)</script>\n\n[Safe](/services/seo/)');
  assert.ok(!result.html.includes('<script>'));
  assert.ok(!result.html.includes('href="javascript:'));
  assert.ok(result.html.includes('href="/services/seo/"'));
  assert.equal(result.sections[0].label,'Useful link');
});


test('article tables keep their section, column names, keyboard access and safe markup',async()=>{
  const {html}=renderArticleMarkdown('## Review "A" & B\n\n| **Item** | Value |\n| --- | ---: |\n| Order | 60 |\n\n| Type | Link |\n| --- | --- |\n| A | [Page](/blog/) |');
  assert.match(html,/<table id="article-table-1" tabindex="0" aria-label="Review &quot;A&quot; &amp; B — Item, Value"/);
  assert.match(html,/<th scope="col"><strong>Item<\/strong><\/th>/);
  assert.match(html,/<td align="right">60<\/td>/);
  const {publicPageEntities}=await import('../src/lib/public-images.ts');
  const canonical='https://www.zincdigital.co/blog/example/';
  const {tables}=publicPageEntities('<article data-source-id="1">'+html+'</article><dialog>'+html+'</dialog><aside>'+html+'</aside>',canonical);
  assert.deepEqual(tables.map(t=>[t['@type'],t.url,t.name]),[
    ['Table',canonical+'#article-table-1','Review "A" & B — Item, Value'],
    ['Table',canonical+'#article-table-2','Review "A" & B — Type, Link'],
  ]);
});

test('a table before the first heading uses its columns as its accessible name',()=>{
  const {html}=renderArticleMarkdown('| Item | Value |\n| --- | --- |\n| Order | 60 |');
  assert.match(html,/aria-label="Item, Value"/);
  assert.match(html,/<td>60<\/td>/);
});
