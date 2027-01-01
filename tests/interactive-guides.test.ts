import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { extractText } from 'unpdf';
import { authoredArticles } from '../src/data/article-library.ts';
import { guideFor } from '../src/data/blog-strategy.ts';
import tools from '../src/data/interactive-guides.json' with {type:'json'};

const download = (name: string) => readFileSync(new URL('../public/downloads/' + name, import.meta.url));
const kirk = 'Kirk Musick, MS, MBA';
for (const [slug, byline, pillar, pages, worksheet, extra, steps] of [
  ['scope-first-business-app-workflow', kirk, 'apps', 6, 'service-visit-acceptance.pdf', 'service-visit-workflow.csv', [4,6]],
  ['what-ai-discovery-changes-editorial-plan', 'Wendy Funnell', 'content', 6, 'editorial-plan-review.pdf', 'ai-editorial-decision-register.csv', [2,6]],
  ['what-can-you-afford-to-spend-on-an-order', kirk, 'commerce', 8, 'order-acquisition-worksheet.pdf', 'order-acquisition-calculator.xlsx', [4,5,6,7]],
  ['ga4-ecommerce-event-validation', kirk, 'growth', 6, 'ga4-order-audit.pdf', 'ga4-order-test.csv', [1,5,6]],
] as const) {
  test(slug+' keeps the author, pillar, numbered illustrations and matching tools', async () => {
    const post = authoredArticles.find(p => p.slug === slug)!;
    const guide = guideFor(slug)!;
    assert.equal(post.authorName, byline);
    assert.equal(guide.id, pillar);
    if (guide.slug !== slug) assert.ok(post.markdown.includes('](/blog/'+guide.slug+'/)'));
    for (const prefix of ['/services/', '/blog/category/']) {
      assert.ok(post.markdown.includes(']('+prefix+post.primaryService+'/)'));
    }
    const { key, forms } = tools[slug];
    const sections = post.markdown.split(/^## /m).slice(1);
    assert.equal(sections.length, pages);
    sections.forEach((section, i) => {
      assert.ok(section.startsWith((i+1)+'. '));
      assert.ok(section.includes('/media/'+key+'/0'+(i+1)+'-'));
    });
    const offline = key+'-tools.html';
    for (const file of [offline, worksheet, extra]) {
      assert.ok(post.markdown.includes('](/downloads/'+file+')'));
      assert.ok(download(file).length);
    }
    const html = download(offline).toString();
    assert.doesNotMatch(html, /<(?:script|img|link) [^>]*(?:href|src)="https?:/);
    assert.equal(html.match(/<form /g)?.length, steps.length);
    assert.equal(forms.length, steps.length);
    forms.forEach((id, i) => {
      assert.ok(sections[steps[i]-1].includes('<!-- '+id+' -->'));
      const form = html.split('<form id="'+id+'"')[1].split('</form>')[0];
      assert.ok(form.includes('Worksheet / Step '+steps[i]));
    });
    const bytes = download(worksheet);
    assert.ok(bytes.includes('/AcroForm'));
    const pdf = await extractText(new Uint8Array(bytes), { mergePages:true });
    assert.equal(pdf.totalPages, pages);
    assert.ok(pdf.text.includes(byline));
  });
}
