import type { SiteLanguage } from '@/lib/site-navigation';

export type PaperHighlightImage = {
  image: string;
  image_alt: string;
  width: number;
  height: number;
};

export type PaperHighlight = PaperHighlightImage & {
  tldr: string;
  poster?: PaperHighlightImage;
  figures: PaperHighlightImage[];
};

export type PaperHighlightCatalog = Record<string, Record<SiteLanguage, PaperHighlight & {
  summary: string;
  resources: { label: string; url: string }[];
}>>;

// Release worktrees on Windows can use CRLF even when the source uses LF.
export function matchPaperByline(markdown: string) {
  return markdown.match(/^\*(?:Authors|作者)\*[^\S\r\n]+([^\r\n]+(?:\r?\n[ \t]*\r?\n\\\* (?:Co-first authors\.|共同第一作者。))?)$/m);
}

/** Gallery paths already include the site's base path. Only wide WebPs have 720px siblings. */
export function gallerySrcSet(src: string, width: number): string | undefined {
  if (!/\.webp$/i.test(src) || width <= 720) return undefined;
  return `${src.replace(/\.webp$/i, '-720.webp')} 720w, ${src} ${width}w`;
}
