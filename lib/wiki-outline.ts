import type { Element, Root, RootContent } from 'hast';

export function textContent(node: RootContent): string {
  if (node.type === 'text') return node.value;
  if (node.type === 'element') return node.children.map(textContent).join('');
  return '';
}

export function wikiSectionId(text: string) {
  const slug = text.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'heading';
  return `section-${slug}`;
}

/** Build links from the same rendered heading tree, including Markdown formatting and footnotes. */
export function rehypeWikiOutline({ label, gallery }: { label: string; gallery?: boolean }) {
  return (tree: Root) => {
    const headings: Element[] = [];
    const used = new Set<string>();
    const collect = (nodes: RootContent[]) => {
      for (const [index, node] of nodes.entries()) {
        if (node.type !== 'element') continue;
        // GFM appends a space before each return link. Keep it on the last line of the note.
        if (node.tagName === 'a' && 'dataFootnoteBackref' in node.properties) {
          const previous = nodes[index - 1];
          if (previous?.type === 'text') previous.value = previous.value.replace(/ $/, '\u00a0');
        }
        if (node.properties.id) used.add(String(node.properties.id));
        if (node.tagName === 'h2' || node.tagName === 'h3') headings.push(node);
        collect(node.children);
      }
    };
    collect(tree.children);
    for (const heading of headings) {
      if (heading.properties.id) continue;
      const base = wikiSectionId(textContent(heading));
      let id = base;
      let suffix = 2;
      while (used.has(id)) id = `${base}-${suffix++}`;
      used.add(id);
      heading.properties.id = id;
      heading.properties.tabIndex = -1;
    }
    const sections = headings.filter((heading) => heading.tagName === 'h2');
    // Keep the introduction first; section links belong at the transition into the article.
    const firstSection = sections.length ? tree.children.indexOf(sections[0]) : tree.children.length;
    if (gallery) {
      tree.children.splice(firstSection, 0, {
        type: 'element', tagName: 'figure', properties: { className: ['entry-gallery'] }, children: []
      });
    }
    if (sections.length < 2) return;
    tree.children.splice(tree.children.indexOf(sections[0]), 0, {
      type: 'element', tagName: 'nav', properties: { className: ['wiki-article-contents'], ariaLabel: label },
      children: [
        { type: 'element', tagName: 'span', properties: { className: ['wiki-contents-label'] }, children: [{ type: 'text', value: label }] },
        {
            type: 'element', tagName: 'ol', properties: {},
            children: sections.map((heading) => ({
              type: 'element', tagName: 'li', properties: {},
              children: [{
                type: 'element', tagName: 'a', properties: { href: `#${encodeURIComponent(String(heading.properties.id))}` },
                children: [{ type: 'text', value: textContent(heading) }]
              }]
            }))
        }
      ]
    });
  };
}
