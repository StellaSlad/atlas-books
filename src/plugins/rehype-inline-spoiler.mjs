import { visit } from 'unist-util-visit';

/**
 * Turns `||masked text||` in Markdown into an inline spoiler.
 *
 * Exists so a page that is mostly safe can hide one dangerous sentence without
 * gating the whole thing. The character pages are the reason: most of Tristan
 * Caine's page is premise-level, one paragraph is not.
 *
 * Deliberately a local rehype plugin rather than switching the content to MDX.
 * It keeps every content file plain Markdown, which is what the owner edits, and
 * adds no dependency -- `unist-util-visit` already ships inside Astro's pipeline.
 *
 * The masked text stays in the DOM and is only visually obscured, so it is still
 * indexed. Hiding it with `display: none` would risk it being discounted.
 */
const PATTERN = /\|\|([\s\S]+?)\|\|/g;

export function rehypeInlineSpoiler() {
  return (tree) => {
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || index === null) return;
      if (parent.tagName === 'code' || parent.tagName === 'pre') return;
      if (!node.value.includes('||')) return;

      const out = [];
      let last = 0;
      let m;
      PATTERN.lastIndex = 0;

      while ((m = PATTERN.exec(node.value)) !== null) {
        if (m.index > last) {
          out.push({ type: 'text', value: node.value.slice(last, m.index) });
        }
        out.push({
          type: 'element',
          tagName: 'span',
          properties: {
            className: ['spoiler-inline'],
            tabIndex: 0,
            role: 'button',
            'aria-label': 'Spoiler, activate to reveal',
            'data-spoiler': '',
          },
          children: [{ type: 'text', value: m[1] }],
        });
        last = m.index + m[0].length;
      }

      if (!out.length) return;
      if (last < node.value.length) {
        out.push({ type: 'text', value: node.value.slice(last) });
      }

      parent.children.splice(index, 1, ...out);
      return index + out.length;
    });
  };
}

export default rehypeInlineSpoiler;
