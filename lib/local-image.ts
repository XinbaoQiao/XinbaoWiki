import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

// SVG dimensions may use physical units. Browsers use 96 CSS pixels per inch,
// whereas a rasterizer's default density can give a smaller intrinsic size.
function svgLength(tag: string, name: 'width' | 'height') {
  const value = tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']+)["']`, 'i'))?.[1].trim();
  const match = value?.match(/^([\d.]+)(px|mm|cm|in|pt|pc)?$/i);
  if (!match) return 0;
  const scale: Record<string, number> = { px: 1, mm: 96 / 25.4, cm: 96 / 2.54, in: 96, pt: 96 / 72, pc: 16 };
  return Number(match[1]) * scale[match[2]?.toLowerCase() || 'px'];
}

/** Measure unprefixed public assets at render time. Never fetch remote images. */
export async function localImageSize(src: string) {
  const [pathname] = src.split(/[?#]/, 1);
  if (!/^\/(?:[\w-]+\/)*[\w-]+(?:\.[\w-]+)*\.(?:avif|gif|jpe?g|png|webp|svg)$/i.test(pathname)) return;
  const file = path.join(process.cwd(), 'public', pathname);
  // Missing or unreadable media should not prevent the article from rendering.
  return measure(file).catch(() => undefined);
}

async function measure(file: string) {
  if (/\.svg$/i.test(file)) {
    const tag = (await readFile(file, 'utf8')).match(/<svg\b[^>]*>/i)?.[0] ?? '';
    if (!tag) return;
    const box = tag.match(/\sviewBox\s*=\s*["']([^"']+)["']/i)?.[1].trim().split(/[\s,]+/).map(Number);
    const w = svgLength(tag, 'width');
    const h = svgLength(tag, 'height');
    if (w && h) return { width: w, height: h };
    if (box && box[2] > 0 && box[3] > 0) {
      const ratio = box[2] / box[3];
      const width = w || (h ? h * ratio : Math.min(300, 150 * ratio));
      return { width, height: width / ratio };
    }
    return { width: w || 300, height: h || 150 };
  }
  const { autoOrient } = await sharp(file).metadata();
  return autoOrient;
}
