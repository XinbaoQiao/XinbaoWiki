'use client';

import { thumbnailSrcSet } from '@/lib/thumbnail';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { WikiLink } from '@/components/WikiLink';
import { PublicationLinkIcon, publicationLinkKind, publicationLinkTitle, publicationResourceLabel, isPdfHref } from '@/components/PublicationLinkLegend';
import { PaperImageLightbox, type ExpandedPaperImage } from '@/components/PaperImageLightbox';
import { gallerySrcSet, type PaperHighlightCatalog, type PaperHighlightImage } from '@/lib/paper-highlights';
import type { AcceptedPaper, AcceptedPaperLink } from '@/lib/site-updates';
import type { SiteLanguage } from '@/lib/site-navigation';
import styles from './PaperAcceptancePreview.module.css';
import { useAnimatedDisclosure } from '@/components/useAnimatedDisclosure';

function withBasePath(pathname: string) {
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');
  return `${basePath}${pathname}`;
}

export function PaperAcceptancePreview({ papers, acceptanceLinks, language, defaultOpen = false, view = 'compact', highlights, visible = true, announcement, announcementHasTitle = false }: {
  papers: readonly AcceptedPaper[];
  acceptanceLinks?: readonly AcceptedPaperLink[];
  language: SiteLanguage;
  defaultOpen?: boolean;
  view?: 'compact' | 'detailed';
  highlights?: PaperHighlightCatalog;
  visible?: boolean;
  announcement?: ReactNode;
  announcementHasTitle?: boolean;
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
  const copy = language === 'zh'
    ? { summary: highlights ? '论文简介' : '查看论文首页', details: '查看论文与概览', gallery: highlights ? '论文首页与简介' : '论文首页与标题', showcase: '论文首页、配图与概览', page: '定稿首页', previous: '上一篇论文', next: '下一篇论文', navigation: '切换录用论文', figure: '放大查看', close: '关闭图片', links: '链接：' }
    : { summary: highlights ? 'Paper summary' : papers.length === 1 ? 'View first page' : 'View first pages', details: 'Paper overview', gallery: highlights ? 'Paper first pages and summaries' : 'Paper first pages and titles', showcase: 'Paper first pages, figures and summaries', page: 'Camera-ready version', previous: 'Previous paper', next: 'Next paper', navigation: 'Accepted paper navigation', figure: 'Enlarge image', close: 'Close image', links: 'Links:' };

  const countLabel = language === 'zh' ? `（${papers.length}）` : `(${papers.length})`;

  function showImage(image: PaperHighlightImage, title: string) {
    setExpandedImage({ ...image, image: withBasePath(image.image), title });
  }

  function imageButton(image: PaperHighlightImage, paper: AcceptedPaper, className: string, kind: string, options?: { priority?: boolean; sizes?: string }) {
    const src = withBasePath(image.image);
    const compact = kind === 'first-page' && !detailed;
    const sizes = compact ? undefined : options?.sizes;
    const srcSet = compact ? thumbnailSrcSet(src) : gallerySrcSet(src, image.width);
    return <button className={className} type="button" aria-label={`${copy.figure}: ${image.image_alt}`} data-paper-image={kind} onClick={() => showImage(image, paper.title)}>
      <img
        srcSet={srcSet}
        sizes={sizes}
        src={src}
        width={image.width}
        height={image.height}
        alt={image.image_alt}
        loading={options?.priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={options?.priority ? 'high' : 'low'}
      />
    </button>;
  }

  const gesture = useRef<{ x: number; y: number } | null>(null);
  const navigation = papers.length > 1 && visible && open ? (
    <div className={styles.navigation} data-paper-navigation="" role="group" aria-label={copy.navigation}>
      <button type="button" aria-label={copy.previous} aria-controls={galleryId} disabled={activePaper === 0} onClick={() => setActivePaper((index) => index - 1)}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 5l-5 5 5 5" /></svg>
      </button>
      {papers.length > 2 ? (
        <select value={activePaper} aria-label={language === 'zh' ? '选择论文' : 'Select paper'} aria-controls={galleryId} onChange={(event) => setActivePaper(Number(event.target.value))}>
          {papers.map((paper, index) => <option key={paper.slug} value={index}>{index + 1} / {papers.length}</option>)}
        </select>
      ) : <output aria-live="polite" aria-atomic="true">{activePaper + 1} / {papers.length}</output>}
      <button type="button" aria-label={copy.next} aria-controls={galleryId} disabled={activePaper === papers.length - 1} onClick={() => setActivePaper((index) => index + 1)}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M8 5l5 5-5 5" /></svg>
      </button>
    </div>
  ) : null;

  return <>
    {announcement && <div className={navigation ? styles.announcement : undefined} data-paper-announcement="">
      <div>{announcement}</div>
      {navigation}
    </div>}
    <details ref={disclosure.ref} className={styles.disclosure} data-animated-disclosure="" data-paper-acceptance="" data-preview-view={view} open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary onMouseDown={(event) => { event.preventDefault(); }} onClick={(event) => { event.preventDefault(); if (event.detail === 0) { (event.currentTarget as HTMLElement).focus({ preventScroll: true }); } disclosure.toggle(); }}>{detailed ? copy.details : copy.summary}{papers.length > 1 && <> <span>{countLabel}</span></>}</summary>
      {!announcement && navigation}
      <div className={[styles.gallery, detailed ? styles.detailedGallery : ''].filter(Boolean).join(' ')} id={galleryId} role="region" aria-label={detailed ? copy.showcase : copy.gallery} tabIndex={0}
        onKeyDown={(event) => {
          if (!navigation || event.altKey || event.metaKey || event.ctrlKey || event.target !== event.currentTarget) return;
          const positions: Record<string, number> = { ArrowLeft: activePaper - 1, ArrowRight: activePaper + 1, Home: 0, End: papers.length - 1 };
          if (!Object.hasOwn(positions, event.key)) return;
          event.preventDefault();
          setActivePaper(Math.max(0, Math.min(positions[event.key], papers.length - 1)));
        }}
        onTouchStart={({ touches }) => {
          gesture.current = navigation && touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }}
        onTouchCancel={() => { gesture.current = null; }}
        onTouchEnd={({ changedTouches }) => {
          const start = gesture.current;
          gesture.current = null;
          if (!start || !changedTouches.length) return;
          const dx = changedTouches[0].clientX - start.x;
          const dy = changedTouches[0].clientY - start.y;
          if (Math.abs(dx) < Math.max(45, 2 * Math.abs(dy))) return;
          setActivePaper((index) => Math.max(0, Math.min(index + (dx < 0 ? 1 : -1), papers.length - 1)));
        }}
      >
        {papers.map((paper, index) => {
          const slug = language === 'zh' ? `${paper.slug}_zh` : paper.slug;
          const highlight = highlights?.[paper.slug]?.[language];
          const resources = highlight ? [...(paper.pdf ? [{ label: publicationResourceLabel(paper.pdf, language, 'PDF'), url: paper.pdf }] : []), ...highlight.resources]
            .filter((resource, index, links) => links.findIndex(link => link.url === resource.url) === index)
            .map((resource) => ({ ...resource, label: publicationResourceLabel(resource.url, language, resource.label) })) : [];
          const pageLabel = paper.pageKind === 'first-page'
            ? (language === 'zh' ? '论文首页' : 'First page')
            : copy.page;
          const label = paper.pdf && publicationResourceLabel(paper.pdf, language);
          const resourceLabel = paper.pdfKind === 'arxiv-preprint' ? 'arXiv PDF'
            : label === 'PDF' && paper.pageKind !== 'first-page'
              ? (language === 'zh' ? '定稿 PDF' : 'Camera-ready PDF')
              : label;
          const isActive = activePaper === index;
          return (
            <figure className={styles.paper} key={paper.slug} data-paper-slug={paper.slug} hidden={!isActive}>
              {((visible && open) || retainContent) && isActive && <>
              {imageButton({ image: paper.image, width: paper.width, height: paper.height, image_alt: `${paper.title} — ${pageLabel}` }, paper, styles.imageLink, 'first-page', { priority: true, sizes: '(max-width: 1023px) 90vw, 420px' })}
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
                {!announcementHasTitle && <WikiLink href={withBasePath(`/wiki/${slug}/`)} titleMorphSlug={slug} titleMorphDestTitle={paper.title}>{paper.title}</WikiLink>}
                <div className={styles.brief}>
                  {highlight && <p className={styles.summary} data-paper-summary="">{highlight.summary}</p>}
                  {paper.pdf ? (
                    <span>
                      <a className="publication-resource-link" href={paper.pdf} target="_blank" rel="noopener noreferrer" title={publicationLinkTitle(paper.pdf, language) ?? resourceLabel}>
                        <PublicationLinkIcon href={paper.pdf} />
                        {resourceLabel}
                        {isPdfHref(paper.pdf) || publicationLinkKind(paper.pdf) ? '' : ' ↗'}
                      </a>
                    </span>
                  ) : !highlight && paper.pageKind !== 'first-page' && <span>{copy.page}</span>}
                </div>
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
      <PaperImageLightbox language={language} image={expandedImage} closeLabel={copy.close} onClose={() => setExpandedImage(null)} />
    </details>
  </>;
}

function AcceptancePaperLinks({ papers, language }: { papers: readonly AcceptedPaperLink[]; language: SiteLanguage }) {
  return papers.map((paper) => {
    const slug = language === 'zh' ? `${paper.slug}_zh` : paper.slug;
    return <WikiLink href={withBasePath(`/wiki/${slug}/`)} titleMorphSlug={slug} titleMorphDestTitle={paper.title} key={paper.slug}>{paper.title}</WikiLink>;
  });
}
