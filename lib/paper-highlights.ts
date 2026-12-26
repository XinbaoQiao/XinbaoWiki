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
  resources: { label: string; url: string }[];
}>>;

/** Gallery paths already include the site's base path. Only wide WebPs have 720px siblings. */
export function gallerySrcSet(src: string, width: number): string | undefined {
  if (!/\.webp$/i.test(src) || width <= 720) return undefined;
  return `${src.replace(/\.webp$/i, '-720.webp')} 720w, ${src} ${width}w`;
}
