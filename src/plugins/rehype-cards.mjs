import { visit } from 'unist-util-visit';

/**
 * Card callouts for Markdown.
 *
 *     > [!card] Optional title
 *     > Body text.
 *
 *     > [!key] The single thing to take away
 *     > Body text.
 *
 * Consecutive cards are wrapped in a deck and laid out side by side on wide
 * screens, so two or three short cards read as a set rather than a stack.
 *
 * Uses the GitHub alert convention (`> [!type]`) so the source stays plain
 * Markdown and degrades acceptably anywhere else. A plain blockquote is left
 * alone — those are the author asides.
 *
 * Local plugin, no dependency, same approach as rehype-inline-spoiler.
 *
 * NOTE on the marker match: Markdown folds
 *
 *     > [!card] Title
 *     > Body text
 *
 * into a SINGLE text node containing a newline, so the marker must be matched
 * against the first line only. Matching the whole node value silently failed for
 * every card whose body began with plain text, which is most of them.
 */
const TYPES = new Set(['card', 'key']);
const MARKER = /^\[!(\w+)\]\s*(.*)$/;

function firstTextNode(node) {
  if (node.type === 'text') return node;
  if (!node.children) return null;
  for (const c of node.children) {
    const t = firstTextNode(c);
    if (t) return t;
  }
  return null;
}

function isCard(node) {
  return (
    node.type === 'element' &&
    node.tagName === 'aside' &&
    Array.isArray(node.properties?.className) &&
    node.properties.className.includes('callout')
  );
}

/** Wrap runs of adjacent cards in a deck. Plain recursion, not visit(), because
 *  this rewrites children wholesale and mutating during traversal is fragile. */
function groupDecks(node) {
  if (!node || !Array.isArray(node.children)) return;

  for (const child of node.children) groupDecks(child);

  const out = [];
  let run = [];

  const flush = () => {
    if (run.length > 1) {
      out.push({
        type: 'element',
        tagName: 'div',
        properties: { className: ['card-deck'], 'data-count': String(run.length) },
        children: run,
      });
    } else {
      out.push(...run);
    }
    run = [];
  };

  for (const child of node.children) {
    if (isCard(child)) {
      run.push(child);
    } else if (child.type === 'text' && !child.value.trim() && run.length) {
      // whitespace between adjacent cards: drop it, keep the run alive
    } else {
      flush();
      out.push(child);
    }
  }
  flush();

  node.children = out;
}

export function rehypeCards() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'blockquote') return;

      const firstPara = (node.children || []).find(
        (c) => c.type === 'element' && c.tagName === 'p',
      );
      if (!firstPara) return;

      const text = firstTextNode(firstPara);
      if (!text) return;

      const raw = text.value;
      const nl = raw.indexOf('\n');
      const firstLine = (nl === -1 ? raw : raw.slice(0, nl)).trim();

      const m = MARKER.exec(firstLine);
      if (!m || !TYPES.has(m[1])) return;

      const kind = m[1];
      const title = m[2].trim();
      const remainder = nl === -1 ? '' : raw.slice(nl + 1);

      const rest = node.children.filter((c) => c !== firstPara);
      const otherChildren = firstPara.children.filter((c) => c !== text);

      // Keep the opening paragraph if anything survives the marker line.
      if (remainder.trim() || otherChildren.length) {
        text.value = remainder.replace(/^\n+/, '');
        rest.unshift(firstPara);
      }

      node.tagName = 'aside';
      node.properties = { className: ['callout', `callout--${kind}`] };
      node.children = title
        ? [
            {
              type: 'element',
              tagName: 'p',
              properties: { className: ['callout__title'] },
              children: [{ type: 'text', value: title }],
            },
            ...rest,
          ]
        : rest;
    });

    groupDecks(tree);
  };
}

export default rehypeCards;
