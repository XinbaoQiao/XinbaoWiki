'use client';

import { thumbnailSrcSet } from '@/lib/thumbnail';
import { useRef, useState } from 'react';
import { PaperImageLightbox } from '@/components/PaperImageLightbox';
import { gallerySrcSet, type PaperHighlightImage } from '@/lib/paper-highlights';
import type { SiteLanguage } from '@/lib/site-navigation';

const figureSizes = '(max-width: 720px) 92vw, 780px';

export type ReadingImage = PaperHighlightImage & { original?: Omit<PaperHighlightImage, 'image_alt'> };

export function EntryFigures({ images, language, caption, kind }: {
  images: ReadingImage[];
  language: SiteLanguage;
  caption?: string;
  kind: 'topic' | 'paper' | 'inline';
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const zh = language === 'zh';
  const active = images[index] ?? images[0];
  const multiple = images.length > 1;
  const label = zh ? '放大查看' : 'Enlarge';
  const title = caption || active.image_alt;
  const direction = useRef(0);
  function show(next: number, delta = next - index) {
    if (next === index) return;
    direction.current = Math.sign(delta);
    setIndex(next);
  }
  function step(delta: number) {
    show((index + delta + images.length) % images.length, delta);
  }
  return (
    <figure className={`entry-figure entry-figure-${kind}`}>
      <button className="entry-visual" type="button" onClick={() => setOpen(true)}
        aria-label={`${label} · ${active.image_alt}`} aria-haspopup="dialog">
        {/* Update candidates before src so switching does not refetch the previous image. */}
        <img alt={active.image_alt} width={active.width || undefined} height={active.height || undefined}
          style={kind === 'inline' && active.width ? { width: active.width } : undefined}
          decoding="async" loading={kind === 'inline' ? 'lazy' : 'eager'}
          fetchPriority={kind === 'paper' ? 'low' : undefined}
          srcSet={kind === 'topic' ? thumbnailSrcSet(active.image, 300)
            : kind === 'paper' ? gallerySrcSet(active.image, active.width) : undefined}
          sizes={kind === 'paper' ? figureSizes : undefined} src={active.image}
          onLoad={({ currentTarget }) => {
            const from = direction.current;
            direction.current = 0;
            if (!from || !currentTarget.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            currentTarget.animate([
              { opacity: .35, transform: 'translateX(' + from * 12 + 'px)' },
              { opacity: 1, transform: 'translateX(0)' }
            ], { duration: 220, easing: 'ease-out' });
          }} />
        <span aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6M7 10h6m-3-3v6" />
          </svg>
          {kind === 'topic' && label}
        </span>
      </button>
      {multiple && (
        <div className="figure-selector">
          <button type="button" className="step-figure" onClick={() => step(-1)} aria-label={zh ? '上一幅图' : 'Previous figure'}>‹</button>
          <div className="entry-thumbnails" role="group" aria-label={zh ? '论文配图' : 'Paper figures'}>
            {images.map((item, i) => (
              <button key={item.image} type="button" aria-pressed={index === i}
                aria-label={`${i + 1} / ${images.length} · ${item.image_alt}`}
                onClick={() => show(i)}
                onKeyDown={event => {
                  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
                  event.preventDefault();
                  const next = (i + (event.key === 'ArrowRight' ? 1 : -1) + images.length) % images.length;
                  show(next, event.key === 'ArrowRight' ? 1 : -1);
                  event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus();
                }}>
                {/* The first preview reuses the initial figure at the same resolution. */}
                <img srcSet={i === 0 && kind === 'paper' ? gallerySrcSet(item.image, item.width)
                  : thumbnailSrcSet(item.image, i === 0 && kind === 'topic' ? 300 : 160)}
                  sizes={i === 0 && kind === 'paper' ? figureSizes : undefined} src={item.image}
                  width={item.width} height={item.height} alt="" loading="lazy" decoding="async" fetchPriority="low" />
              </button>
            ))}
          </div>
          <button type="button" className="step-figure" onClick={() => step(1)} aria-label={zh ? '下一幅图' : 'Next figure'}>›</button>
        </div>
      )}
      <figcaption aria-live={multiple ? 'polite' : undefined} aria-atomic="true">
        {multiple && <b>{index + 1} / {images.length}</b>}
        {title}
      </figcaption>
      <PaperImageLightbox image={open ? { ...active, ...active.original, title } : null}
        onClose={() => setOpen(false)} closeLabel={zh ? '关闭' : 'Close'} language={language} />
    </figure>
  );
}
