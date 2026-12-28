'use client';

import { type CSSProperties, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { PaperHighlightImage } from '@/lib/paper-highlights';
import styles from './PaperImageLightbox.module.css';

export type ExpandedPaperImage = PaperHighlightImage & { title: string };

export function PaperImageLightbox({ image, closeLabel, onClose, language }: {
  image: ExpandedPaperImage | null;
  closeLabel: string;
  language?: 'en' | 'zh';
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const [zoom, setZoom] = useState(false);
  const titleId = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const focusPoint = useRef({ x: .5, y: .5 });

  useLayoutEffect(() => {
    const frame = viewport.current;
    if (!frame || !zoom) return;
    const { x, y } = focusPoint.current;
    frame.scrollLeft = x * frame.scrollWidth - frame.clientWidth / 2;
    frame.scrollTop = y * frame.scrollHeight - frame.clientHeight / 2;
  }, [zoom]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!image || !dialog) return;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [image]);

  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => dialogRef.current?.close(), 170);
    return () => window.clearTimeout(timer);
  }, [closing]);

  function requestClose() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) dialogRef.current?.close();
    else setClosing(true);
  }

  if (!image) return null;
  const zoomLabel = zoom ? (language === 'zh' ? '适应窗口' : 'Fit to window')
    : (language === 'zh' ? '原图尺寸' : 'Original size');
  function toggleZoom(x = .5, y = .5) {
    focusPoint.current = { x, y };
    setZoom(value => !value);
  }
  return createPortal(
    <dialog
      aria-labelledby={titleId}
      className={styles.dialog}
      data-closing={closing || undefined}
      data-paper-image-dialog=""
      onKeyDown={event => {
        if (!zoom || event.altKey || event.ctrlKey || event.metaKey) return;
        const pan = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
        if (!Object.hasOwn(pan, event.key)) return;
        event.preventDefault();
        const [x, y] = pan[event.key as keyof typeof pan];
        viewport.current?.scrollBy(x * 64, y * 64);
      }}
      onCancel={(event) => { event.preventDefault(); requestClose(); }}
      onClose={() => { setClosing(false); setZoom(false); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) requestClose();
      }}
      ref={dialogRef}
    >
      <header className={styles.header}>
        <h2 id={titleId}>{image.title}</h2>
        <button type="button" className={styles.zoom} aria-label={zoomLabel} onClick={() => toggleZoom()}>
          {zoom ? (language === 'zh' ? '适应' : 'Fit') : '100%'}
        </button>
        <button aria-label={closeLabel} onClick={requestClose} type="button">×</button>
      </header>
      <div className={styles.visual} ref={viewport} data-zoom={zoom || undefined}>
        <button type="button" aria-pressed={zoom} onClick={event => {
          const bounds = event.currentTarget.querySelector('img')?.getBoundingClientRect();
          if (zoom || !event.detail || !bounds?.width || !bounds.height) return toggleZoom();
          toggleZoom((event.clientX - bounds.left) / bounds.width, (event.clientY - bounds.top) / bounds.height);
        }}
          aria-label={language === 'zh' ? '切换图片缩放' : 'Toggle image zoom'}>
          <img src={image.image} alt={image.image_alt}
            width={image.width || undefined} height={image.height || undefined}
            style={image.width && image.height ? {
              '--image-width': image.width + 'px',
              '--image-ratio': image.width / image.height
            } as CSSProperties : undefined} />
        </button>
      </div>
    </dialog>, document.body
  );
}
