'use client';

import { useEffect, useState } from 'react';
import type { WikiImageItem } from '@/lib/wiki';

type Props = {
  items: WikiImageItem[];
  language: 'en' | 'zh';
};

export function PortraitGallery({ items, language }: Props) {
  const [index, setIndex] = useState(0);
  const current = items[index];
  const reserveCaptionSlot = items.some((item) => Boolean(item.caption));
  const previousLabel = language === 'zh' ? '上一张肖像' : 'Previous portrait';
  const nextLabel = language === 'zh' ? '下一张肖像' : 'Next portrait';
  const status = language === 'zh'
    ? `第 ${index + 1} 张，共 ${items.length} 张：${current.alt}`
    : `Image ${index + 1} of ${items.length}: ${current.alt}`;

  function move(offset: number) {
    setIndex((currentIndex) => (currentIndex + offset + items.length) % items.length);
  }

  useEffect(() => {
    if (items.length < 2) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || /(^|-)[23]g$/.test(connection?.effectiveType ?? '')) return;
    const warm = () => {
      const next = items[(index + 1) % items.length];
      const prev = items[(index - 1 + items.length) % items.length];
      for (const item of new Set([next, prev])) {
        if (!item?.src) continue;
        const img = new Image();
        img.decoding = 'async';
        img.fetchPriority = 'low';
        img.src = item.src;
      }
    };
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) {
      const id = ric(warm, { timeout: 1200 });
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(warm, 400);
    return () => window.clearTimeout(timer);
  }, [index, items]);

  return (
    <div className="wiki-infobox-image wiki-portrait-gallery">
      <div className="wiki-portrait-gallery-frame">
        <img
          src={current.src}
          alt={current.alt}
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={index === 0 ? 'high' : 'low'}
          sizes="(max-width: 720px) 42vw, 280px"
          width={560}
          height={700}
          style={{ objectFit: current.fit || 'cover', objectPosition: current.position || '50% 38%' }}
        />
        <button
          type="button"
          className="wiki-portrait-gallery-arrow wiki-portrait-gallery-arrow-previous"
          aria-label={previousLabel}
          onClick={() => move(-1)}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          type="button"
          className="wiki-portrait-gallery-arrow wiki-portrait-gallery-arrow-next"
          aria-label={nextLabel}
          onClick={() => move(1)}
        >
          <span aria-hidden="true">›</span>
        </button>
        <span className="wiki-portrait-gallery-count" aria-hidden="true">
          {index + 1} / {items.length}
        </span>
      </div>
      {(reserveCaptionSlot || current.caption) && (
        <div
          className="wiki-infobox-caption"
          aria-hidden={current.caption ? undefined : true}
        >
          {current.caption || null}
        </div>
      )}
      <span className="sr-only" aria-live="polite">{status}</span>
    </div>
  );
}