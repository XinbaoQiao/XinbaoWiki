import type { ComponentProps } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

export default function ChatMathMarkdown({ remarkPlugins, ...props }: ComponentProps<typeof ReactMarkdown>) {
  return <ReactMarkdown {...props} remarkPlugins={[remarkMath, ...(remarkPlugins ?? [])]} rehypePlugins={[rehypeKatex]} />;
}
