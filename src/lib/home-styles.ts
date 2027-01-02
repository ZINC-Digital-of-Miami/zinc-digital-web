import postcss from 'postcss';
import {createHash} from 'node:crypto';

const hash = (css: string) => 'sha256-' + createHash('sha256').update(css).digest('base64');

// The shell bundles service, article and case layouts into the home page.
// Only discard whole rules where every selector requires an absent interior
// class or root. Keep mixed rules, dynamic form states and the cascade order.
export function trimHomeStyles(html: string) {
  const classes = new Set([...html.matchAll(/\sclass="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/)));
  const hasInnerRoot = html.includes('id="zsRoot"');
  const unused = (selector: string) => {
    if (selector.startsWith('#zsRoot ')) return !hasInnerRoot;
    const name = selector.match(/^\.((?:p|c|ba|wl|s)-[\w-]+|viewer[\w-]*)\b/)?.[1];
    return !!name && !classes.has(name) && !/^p-(?:form|err|ctrls|check|legal|fields|textbtn)/.test(name);
  };

  for (const [, css] of html.matchAll(/<style>([\s\S]*?)<\/style>/g)) {
    if (!css.includes('.zn-hero') || !css.includes('.p-intro')) continue;
    const root = postcss.parse(css);
    root.walkRules(rule => {
      if (rule.selectors.every(unused)) rule.remove();
    });
    root.walkAtRules(rule => {
      if (rule.name === 'media' && rule.nodes?.length === 0) rule.remove();
    });
    const compact = root.toString();
    if (compact === css) continue;
    // Replace only the matching style digest in Astro's generated CSP.
    const policy = html.match(/<meta http-equiv="content-security-policy"[^>]*>/i)?.[0];
    const previous = hash(css);
    if (!policy?.match(/\bstyle-src [^;"]+/)?.[0].includes(previous)) {
      throw new Error('Home stylesheet missing from the content security policy');
    }
    html = html.replace(policy, () => policy.replace(previous, hash(compact)))
      .replace('<style>' + css + '</style>', () => '<style>' + compact + '</style>');
  }
  return html;
}
