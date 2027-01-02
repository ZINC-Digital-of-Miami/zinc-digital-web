import {parseFragment, type DefaultTreeAdapterMap} from 'parse5';

// Subsets of the original Manrope 800 and IBM Plex Sans 400. The body and
// editable fields always use full DM Sans. Fall back to the complete faces if
// a new headline, project or team member needs a character outside these sets.
const heading = /^[A-Za-z &,./<>·’\-]*$/;
const label = /^[A-Za-z0-9 &,./’©·×\-]*$/;

type Node = DefaultTreeAdapterMap['node'];
export function canUseHomeFonts(html: string) {
  function covered(node: Node, face?: RegExp, note = false): boolean {
    if ('value' in node) return !face || face.test(node.value.replace(/[\r\n\t]/g, ' '));
    if (!('childNodes' in node)) return true;
    if ('tagName' in node) {
      if (['svg', 'style', 'script'].includes(node.tagName)) return true;
      const classes = node.attrs.find(a => a.name === 'class')?.value.split(/\s+/) ?? [];
      // Insight titles use the body face, even though they are headings.
      if (classes.includes('note')) note = true;
      if ((!note && /^h[23]$/.test(node.tagName)) || classes.includes('person-n')) face = heading;
      if (['button', 'summary'].includes(node.tagName) ||
          classes.some(c => ['lab', 'kick', 'zn-inquiry', 'home-text-link', 'small-link', 'arrow'].includes(c))) face = label;
    }
    return node.childNodes.every(child => covered(child, face, note));
  }
  return covered(parseFragment(html));
}

// manrope-work-800 keeps the original outlines, hinting, glyph names and
// bounding boxes. Use the complete face if a new project title needs it.
const workHeading = /^[A-Za-z0-9 &,./?©·×’—-]*$/;
export function canUseWorkDisplay(html: string) {
  function covered(node: Node, display = false): boolean {
    if ('value' in node) return !display || workHeading.test(node.value.replace(/[\r\n\t]/g, ' '));
    if (!('childNodes' in node)) return true;
    if ('tagName' in node) {
      if (['svg', 'style', 'script'].includes(node.tagName)) return true;
      if (['h1', 'h2', 'h3', 'strong'].includes(node.tagName)) display = true;
    }
    return node.childNodes.every(child => covered(child, display));
  }
  return covered(parseFragment(html));
}
