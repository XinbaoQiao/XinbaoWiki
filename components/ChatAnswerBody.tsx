'use client';

import { profileHref } from '@/components/ProfileLink';
import { lazy, memo } from 'react';
import { WikiHrefLink } from '@/components/WikiHrefLink';
import type { ChatSource } from '@/components/ChatWithXinbaoPanel';
import type { Root, RootContent } from 'mdast';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const MathMarkdown = lazy(() =>
  import('@/components/ChatMathMarkdown').catch(() => ({ default: ReactMarkdown }))
);

// Transform only Markdown text. Numbers in formulae, code and existing links stay literal.
function citationLinks(sources: ChatSource[], language: 'en' | 'zh') {
  function visit(children: RootContent[]) {
    for (let i = children.length - 1; i >= 0; i--) {
      const node = children[i];
      if (node.type === 'link' || node.type === 'linkReference') continue;
      if ('children' in node) visit(node.children);
      if (node.type !== 'text') continue;
      const pieces: RootContent[] = [];
      let start = 0;
      for (const match of node.value.matchAll(/\[(\d+)\]|\bXinbao Qiao\b|乔鑫宝/g)) {
        const source = match[1] ? sources.find(item => item.number === Number(match[1])) : undefined;
        if (match[1] && !source) continue;
        if (match.index > start) pieces.push({ type: 'text', value: node.value.slice(start, match.index) });
        pieces.push({
          type: 'link', url: source?.href ?? profileHref(language), title: source?.title,
          data: { hProperties: { className: [source ? 'chat-xinbao-citation' : 'wiki-profile-link'] } },
          children: [{ type: 'text', value: match[0] }]
        });
        start = match.index + match[0].length;
      }
      if (!pieces.length) continue;
      if (start < node.value.length) pieces.push({ type: 'text', value: node.value.slice(start) });
      children.splice(i, 1, ...pieces);
    }
  }
  return (tree: Root) => visit(tree.children);
}

export default memo(function ChatAnswerBody({ content, sources, cite, language }: {
  language: 'en' | 'zh';
  content: string;
  sources?: ChatSource[];
  cite: string;
}) {
  const hasMath = content.includes('$') || /(?:`{3,}|~{3,})\s*math\b/i.test(content);
  const Markdown = hasMath ? MathMarkdown : ReactMarkdown;
  return (
    <Markdown
      remarkPlugins={[remarkGfm, [citationLinks, sources || [], language]]}
      components={{
        a: ({ className, href, title, children }) => className === 'wiki-profile-link' && href
          ? <WikiHrefLink href={href} className={className}>{children}</WikiHrefLink>
          : className === 'chat-xinbao-citation' && href
            ? <sup><WikiHrefLink href={href} className={className} title={title}
                aria-label={`${cite} ${children} ${title}`}>{children}</WikiHrefLink></sup>
            : <a href={href} title={title}>{children}</a>
      }}
    >
      {content}
    </Markdown>
  );
});
