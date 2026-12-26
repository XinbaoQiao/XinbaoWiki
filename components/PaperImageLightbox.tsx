'use client';

import { useEffect, useId, useRef, useState } from 'react';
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
  const zoomLabel = language === 'zh' ? '原图尺寸' : 'Original size';
  const toggleZoom = () => setZoom(value => !value);
  return createPortal(
    <dialog
      aria-labelledby={titleId}
      className={styles.dialog}
      data-closing={closing || undefined}
      data-paper-image-dialog=""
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
        <button type="button" className={styles.zoom} aria-label={zoomLabel} aria-pressed={zoom} onClick={toggleZoom}>
          {zoom ? (language === 'zh' ? '适应' : 'Fit') : '100%'}
        </button>
        <button aria-label={closeLabel} onClick={requestClose} type="button">×</button>
      </header>
      <div className={styles.visual} data-zoom={zoom || undefined}>
        <button type="button" aria-pressed={zoom} onClick={toggleZoom}
          aria-label={language === 'zh' ? '切换图片缩放' : 'Toggle image zoom'}>
          <img src={image.image} alt={image.image_alt} />
        </button>
      </div>
    </dialog>, document.body
  );
}
