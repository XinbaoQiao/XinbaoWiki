'use client';

import { useEffect, useId, useState, type ReactNode } from 'react';
import { WikiLink } from '@/components/WikiLink';
import { PublicationLinkIcon, publicationLinkKind, publicationLinkTitle, publicationResourceLabel, isPdfHref } from '@/components/PublicationLinkLegend';
import { PaperImageLightbox, type ExpandedPaperImage } from '@/components/PaperImageLightbox';
import type { PaperHighlightCatalog, PaperHighlightImage } from '@/lib/paper-highlights';
import type { AcceptedPaper, AcceptedPaperLink } from '@/lib/site-updates';
import type { SiteLanguage } from '@/lib/site-navigation';
import styles from './PaperAcceptancePreview.module.css';
import { useAnimatedDisclosure } from '@/components/useAnimatedDisclosure';

function withBasePath(pathname: string) {
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');
  return `${basePath}${pathname}`;
}

/** Prefer a 720w gallery sibling for wide WebP assets (same stem + `-720.webp`). */
function gallerySrcSet(imagePath: string, width: number): string | undefined {
  if (!/\.webp$/i.test(imagePath) || width <= 720) return undefined;
  const preview = imagePath.replace(/\.webp$/i, '-720.webp');
  return `${withBasePath(preview)} 720w, ${withBasePath(imagePath)} ${width}w`;
}

export function PaperAcceptancePreview({ papers, acceptanceLinks, language, defaultOpen = false, view = 'compact', highlights, visible = true, announcement }: {
  papers: readonly AcceptedPaper[];
  acceptanceLinks?: readonly AcceptedPaperLink[];
  language: SiteLanguage;
  defaultOpen?: boolean;
  view?: 'compact' | 'detailed';
  highlights?: PaperHighlightCatalog;
  visible?: boolean;
  announcement?: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const disclosure = useAnimatedDisclosure(open, setOpen);
  const [retainContent, setRetainContent] = useState(visible && defaultOpen);
  useEffect(() => {
    if (visible && open) { setRetainContent(true); return; }
    // Keep the outgoing content through the parent's 240 ms collapse animation.
    const timer = window.setTimeout(() => setRetainContent(false), 260);
    return () => window.clearTimeout(timer);
  }, [visible, open]);
  const [activePaper, setActivePaper] = useState(0);
  const [expandedImage, setExpandedImage] = useState<ExpandedPaperImage | null>(null);
  const galleryId = useId();
  const detailed = view === 'detailed';
  const neutralFirstPages = papers.some((paper) => paper.pageKind === 'first-page');
  const copy = language === 'zh'
    ? { summary: '查看 Camera-Ready 首页', details: '查看论文与概览', gallery: '论文首页，从左到右排列', showcase: '论文首页、配图与概览', page: 'Camera-Ready 首页', previous: '上一篇论文', next: '下一篇论文', navigation: '切换录用论文', figure: '放大查看', close: '关闭图片', links: '链接：' }
    : { summary: 'View Camera-Ready first pages', details: 'View paper and overview', gallery: 'Paper first pages, ordered left to right', showcase: 'Paper first pages, figures and summaries', page: 'Camera-Ready first page', previous: 'Previous paper', next: 'Next paper', navigation: 'Accepted paper navigation', figure: 'Enlarge image', close: 'Close image', links: 'Links:' };

  const compactSummary = neutralFirstPages
    ? (language === 'zh' ? '查看论文首页' : 'View first pages')
    : copy.summary;
  const countLabel = neutralFirstPages && language === 'zh' ? `（${papers.length}）` : `(${papers.length})`;

  function showImage(image: PaperHighlightImage, title: string) {
    setExpandedImage({ ...image, image: withBasePath(image.image), title });
  }

  function imageButton(image: PaperHighlightImage, paper: AcceptedPaper, className: string, kind: string, options?: { priority?: boolean; sizes?: string }) {
    const sizes = options?.sizes ?? (detailed ? '(max-width: 1023px) 90vw, 420px' : '(max-width: 720px) 45vw, 260px');
    const srcSet = gallerySrcSet(image.image, image.width);
    return <button className={className} type="button" aria-label={`${copy.figure}: ${image.image_alt}`} data-paper-image={kind} onClick={() => showImage(image, paper.title)}>
      <img
        src={withBasePath(image.image)}
        srcSet={srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.image_alt}
        loading={options?.priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={options?.priority ? 'high' : 'low'}
      />
    </button>;
  }

  const navigation = detailed && papers.length > 1 && visible && open ? (
    <div className={styles.navigation} data-paper-navigation="" role="group" aria-label={copy.navigation}>
      <button type="button" aria-label={copy.previous} aria-controls={galleryId} disabled={activePaper === 0} onClick={() => setActivePaper((index) => index - 1)}>
        <span aria-hidden="true">‹</span>
      </button>
      <output aria-live="polite" aria-atomic="true">{activePaper + 1} / {papers.length}</output>
      <button type="button" aria-label={copy.next} aria-controls={galleryId} disabled={activePaper === papers.length - 1} onClick={() => setActivePaper((index) => index + 1)}>
        <span aria-hidden="true">›</span>
      </button>
    </div>
  ) : null;

  return <>
    {announcement && <div className={navigation ? styles.announcement : undefined} data-paper-announcement="">
      <div>{announcement}</div>
      {navigation}
    </div>}
    <details ref={disclosure.ref} className={styles.disclosure} data-animated-disclosure="" data-paper-acceptance="" data-preview-view={view} open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary onMouseDown={(event) => { event.preventDefault(); }} onClick={(event) => { event.preventDefault(); if (event.detail === 0) { (event.currentTarget as HTMLElement).focus({ preventScroll: true }); } disclosure.toggle(); }}>{detailed ? copy.details : compactSummary} <span>{countLabel}</span></summary>
      {!announcement && navigation}
      <div className={[styles.gallery, detailed ? styles.detailedGallery : ''].filter(Boolean).join(' ')} id={galleryId} role="region" aria-label={detailed ? copy.showcase : copy.gallery} tabIndex={0}>
        {papers.map((paper, index) => {
          const slug = language === 'zh' ? `${paper.slug}_zh` : paper.slug;
          const highlight = highlights?.[paper.slug]?.[language];
          const resources = highlight ? [...(paper.pdf ? [{ label: publicationResourceLabel(paper.pdf, language, 'PDF'), url: paper.pdf }] : []), ...highlight.resources]
            .filter((resource, index, links) => links.findIndex(link => link.url === resource.url) === index)
            .map((resource) => ({ ...resource, label: publicationResourceLabel(resource.url, language, resource.label) })) : [];
          const pageLabel = paper.pageKind === 'first-page'
            ? (language === 'zh' ? '论文首页' : 'First page')
            : copy.page;
          const isActive = !detailed || activePaper === index;
          const prioritize = Boolean(((visible && open) || retainContent) && isActive && index === (detailed ? activePaper : 0));
          return (
            <figure className={styles.paper} key={paper.slug} data-paper-slug={paper.slug} hidden={detailed && activePaper !== index}>
              {((visible && open) || retainContent) && isActive && <>
              {imageButton({ image: paper.image, width: paper.width, height: paper.height, image_alt: `${paper.title} — ${pageLabel}` }, paper, styles.imageLink, 'first-page', { priority: prioritize, sizes: detailed ? '(max-width: 1023px) 90vw, 420px' : '(max-width: 720px) 45vw, 260px' })}
              {detailed && highlight && <div className={styles.highlight} data-paper-highlight="">
                <h3 className={styles.paperTitle} data-paper-title=""><WikiLink href={withBasePath(`/wiki/${slug}/`)} titleMorphSlug={slug} titleMorphDestTitle={paper.title}>{paper.title}</WikiLink></h3>
                <p className={styles.tldr}><strong>TL;DR</strong><span>{highlight.tldr}</span></p>
                <div className={styles.mediaSlot}><div className={styles.media}>
                {imageButton(highlight.poster ?? highlight, paper, styles.leadingImage, highlight.poster ? 'poster' : 'framework', { sizes: '(max-width: 720px) 90vw, 550px' })}
                <div className={styles.supportingImages} data-paper-supporting-images="">
                  {highlight.figures.map((image) => <div key={image.image}>{imageButton(image, paper, styles.supportingImage, 'supporting', { sizes: '(max-width: 720px) 42vw, 260px' })}</div>)}
                </div>
                </div></div>
              </div>}
              {detailed && highlight && resources.length > 0 && (
                <div className={styles.resources} data-paper-resources="">
                  <span>{copy.links}</span>
                  {resources.map((resource) => <a className="publication-resource-link" key={resource.url} href={resource.url} target="_blank" rel="noopener noreferrer" title={publicationLinkTitle(resource.url, language) ?? resource.label}>
                    {publicationLinkKind(resource.url) ? <PublicationLinkIcon href={resource.url} /> : <svg className="publication-resource-icon" aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" data-link-icon="link"><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2 M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2" /></svg>}
                    {resource.label}
                  </a>)}
                </div>
              )}
              {!detailed && <figcaption>
                <WikiLink href={withBasePath(`/wiki/${slug}/`)} titleMorphSlug={slug} titleMorphDestTitle={paper.title}>{paper.title}</WikiLink>
                {paper.pageKind !== 'first-page' && <span>{copy.page}{paper.pdf && <> · <a className="publication-resource-link" href={paper.pdf} target="_blank" rel="noopener noreferrer" title={publicationLinkTitle(paper.pdf, language) ?? publicationResourceLabel(paper.pdf, language)}>
                  {publicationLinkKind(paper.pdf) ? <PublicationLinkIcon href={paper.pdf} /> : null}
                  {publicationResourceLabel(paper.pdf, language)}
                  {isPdfHref(paper.pdf) || publicationLinkKind(paper.pdf) ? '' : ' ↗'}
                </a></>}</span>}
              </figcaption>}
              </>}
            </figure>
          );
        })}
      </div>
      {acceptanceLinks?.length && ((visible && open) || retainContent) ?
        <div className={styles.acceptanceLinks}>
          <small>{language === 'zh' ? '本批次其他录用论文' : 'Also accepted'}</small>
          <AcceptancePaperLinks papers={acceptanceLinks} language={language} />
        </div> : null}
      <PaperImageLightbox image={expandedImage} closeLabel={copy.close} onClose={() => setExpandedImage(null)} />
    </details>
  </>;
}

function AcceptancePaperLinks({ papers, language }: { papers: readonly AcceptedPaperLink[]; language: SiteLanguage }) {
  return papers.map((paper) => {
    const slug = language === 'zh' ? `${paper.slug}_zh` : paper.slug;
    return <WikiLink href={withBasePath(`/wiki/${slug}/`)} titleMorphSlug={slug} titleMorphDestTitle={paper.title} key={paper.slug}>{paper.title}</WikiLink>;
  });
}
