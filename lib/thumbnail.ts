import { getImageProps } from 'next/image';

// Use 160px for thumbnails and 300px for article illustrations, each with a 2x candidate.
// Keep src (and all zoom links) pointing at the original local asset.
export function thumbnailSrcSet(src: string, size: 160 | 300 = 160) {
  if (!/\/(?:topics|papers)\/[^?#]+\.webp(?:\?|$)/i.test(src) || !src.startsWith('/')) return undefined;
  return getImageProps({ src, alt: '', width: size, height: size, quality: 88 }).props.srcSet;
}
