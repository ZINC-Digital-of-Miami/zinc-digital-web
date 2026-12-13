import { Marked } from 'marked';
import { parseFragment, type DefaultTreeAdapterMap } from 'parse5';
const escape = (s:string) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
export const safeLink = (s:string) => !/[\u0000-\u0020\\]/.test(s) && (/^https?:\/\//i.test(s) || /^mailto:/i.test(s) || /^\/(?!\/)/.test(s) || /^#[\w-]+$/.test(s));
const diagramSizes: Record<string,[number,number]> = {'/media/blog-review/expertise-to-article-map.svg':[440,670],'/media/blog-review/ai-editorial-commissioning-loop.svg':[360,1140],'/media/blog-review/platform-responsibility.svg':[360,1160],'/media/blog-review/evidence-families.svg':[360,1160],'/media/blog-review/source-verification.svg':[360,1160],'/media/blog-review/public-evidence.svg':[360,1160],'/media/blog-review/purchase-value-map.svg':[560,760],'/media/blog-review/content-brief-map.svg':[560,760],'/media/blog-review/canonical-decisions.svg':[560,850],'/media/blog-review/campaign-checkpoints.svg':[560,740],'/media/order-economics/spending-bridge.svg':[560,930],'/media/content-hub/pillar-map.svg':[560,1010],'/media/content-hub/link-plan.svg':[560,790]};
const markdown = new Marked({async:false,renderer:{
  html({text}) { return escape(text); },
  link({href,title,tokens}) { const text=this.parser.parseInline(tokens); return safeLink(href) ? `<a href="${escape(href)}"${title?` title="${escape(title)}"`:''}>${text}</a>` : text; },
  image({href,text,title}) { return /^\/(?!\/)/.test(href)&&safeLink(href) ? `<img src="${escape(href)}" alt="${escape(text)}"${diagramSizes[href]?` width="${diagramSizes[href][0]}" height="${diagramSizes[href][1]}"`: ''}${title?` title="${escape(title)}"`:''} loading="lazy" decoding="async">` : escape(text); },
}});
export function renderMarkdown(body:string):string { return markdown.parse(body) as string; }

// Render once so the table of contents and its targets always describe the same draft.
export function renderArticleMarkdown(body:string) {
  const sections: {id:string;label:string}[] = [];
  const text = (node:DefaultTreeAdapterMap['node']):string => node.nodeName === '#text' ? (node as DefaultTreeAdapterMap['textNode']).value : 'childNodes' in node ? node.childNodes.map(text).join('') : '';
  const plain = (html:string) => text(parseFragment(html)).replace(/\s+/g,' ').trim();
  let tableCount = 0;
  const html = renderMarkdown(body).replace(/<h([2-6])>([\s\S]*?)<\/h\1>|<table>([\s\S]*?)<\/table>/g, (element,level,inner,rows:string|undefined) => {
    if (rows !== undefined) {
      const id = 'article-table-'+(++tableCount);
      const columns = [...rows.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map(match=>plain(match[1])).filter(Boolean);
      const name = [sections.at(-1)?.label,columns.join(', ')].filter(Boolean).join(' — ') || 'Table '+tableCount;
      const cells = rows.replace(/<th\b/g,'<th scope="col"');
      return `<table id="${id}" tabindex="0" aria-label="${escape(name)}" aria-description="Scroll horizontally to see additional columns on narrow screens.">${cells}</table>`;
    }
    const id='article-section-'+sections.length;
    const label=plain(inner);
    if (!label) return element;
    sections.push({id,label});
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  return {html,sections};
}
