import { getImageProps } from 'next/image';

// Request only thumbnail renditions. The largest research icon is 158 CSS
// pixels wide. 160 and 320 keep fine strokes legible at high pixel densities.
// Keep src (and all zoom links) pointing at the original local asset.
export function thumbnailSrcSet(src: string) {
  if (!/\/(?:topics|papers)\/[^?#]+\.webp(?:\?|$)/i.test(src) || !src.startsWith('/')) return undefined;
  return getImageProps({ src, alt: '', width: 160, height: 160, quality: 88 }).props.srcSet;
}
