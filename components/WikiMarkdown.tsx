import { ProfileLink } from '@/components/ProfileLink';
import { localImageSize } from '@/lib/local-image';
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown';
import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { EntryFigures, type ReadingImage } from '@/components/EntryFigures';
import { thumbnailSrcSet } from '@/lib/thumbnail';
import type { PaperHighlight } from '@/lib/paper-highlights';
import { ArticleContents } from '@/components/ArticleContents';
import { ProblemIllustration, ResearchGuide } from '@/components/ResearchGuide';
import type { Diagram, Guide, ResearchProject } from '@/lib/research-guide';
import { WikiLink } from '@/components/WikiLink';
import { WikiHrefLink } from '@/components/WikiHrefLink';
import { PublicationLinkIcon, PublicationLinkLegend, publicationLinkLegendTexts, publicationLinkKind, publicationLinkTitle } from '@/components/PublicationLinkLegend';
import { getWikiPageBySlug, pathWithBasePath, wikiSubjectClass } from '@/lib/wiki';
import type { Element } from 'hast';
import { PublicationTable } from '@/components/PublicationTable';
import { wikiSlugFromHref } from '@/lib/wiki-view-transition';
import { rehypeWikiOutline, textContent } from '@/lib/wiki-outline';

type TopicContext = { projects: ResearchProject[]; diagram: Diagram; slug: string };
type Props = { projects?: ResearchProject[]; topicContext?: TopicContext; guide?: Guide; highlight?: PaperHighlight; section?: string; language: "zh" | "en"; markdown: string };


function wikiUrlTransform(value: string) {
  if (/^tel:/i.test(value)) return value;
  return defaultUrlTransform(value);
}

function renderTableLineBreaks(children: ReactNode): ReactNode {
  if (typeof children === 'string') {
    const parts = children.split(/(<br\s*\/?>)/i);
    if (parts.length === 1) return children;
    return parts.map((part, index) => {
      if (/^<br\s*\/?>$/i.test(part)) return <br key={index} />;
      return <Fragment key={index}>{part}</Fragment>;
    });
  }
  if (Array.isArray(children)) {
    return children.map((child, index) => (
      <Fragment key={index}>{renderTableLineBreaks(child)}</Fragment>
    ));
  }
  return children;
}

// A name, its contribution mark and its punctuation wrap as one unit.
function authorNames(children: ReactNode) {
  const names: ReactNode[] = [];
  let current: ReactNode[] = [];
  function finish(space = '') {
    if (current.length) {
      names.push(<Fragment key={names.length}>
        <span className="publication-author">{Children.toArray(current)}</span>{space}
      </Fragment>);
      current = [];
    }
  }
  Children.forEach(children, child => {
    if (typeof child !== 'string') {
      current.push(child);
      return;
    }
    for (const part of child.split(/([、,]\s*)/)) {
      if (!part) continue;
      if (part.startsWith('、') || part.startsWith(',')) {
        current.push(part[0]);
        finish(part.slice(1));
      } else {
        current.push(part);
      }
    }
  });
  finish();
  return names;
}

function publicationFields(children: ReactNode) {
  // Markdown uses line breaks between the title, authors, synopsis and resources.
  // Group those fields without flattening links, author emphasis or Oral markers.
  const fields: ReactNode[][] = [[]];
  Children.forEach(children, child => {
    if (typeof child !== 'string') {
      fields[fields.length - 1].push(child);
      return;
    }
    child.split(/<br\s*\/?>/i).forEach((part, index) => {
      if (index) fields.push([]);
      fields[fields.length - 1].push(index ? part.trimStart() : part);
    });
  });
  return fields.map((field, index) => {
    // Only drop dot separators in a resources-only line. A wrapped line then
    // starts with its link, and prose, author names and venue text stay intact.
    const resources = field.some(isValidElement) && field.every(child =>
      typeof child === 'string' ? /^[\s·]*$/.test(child) :
        isValidElement<{ href?: string }>(child) && child.props.href && publicationLinkKind(child.props.href)
    );
    return <span className="publication-field" data-resources={resources || undefined} key={index}>
      {index === 1 && fields.length >= 4 ? authorNames(field) : Children.toArray(resources ? field.filter(isValidElement) : field)}
    </span>;
  });
}

function publicationMetadata(table: Element) {
  const body = table.children.find(child => child.type === 'element' && child.tagName === 'tbody');
  if (body?.type !== 'element') return [];
  return body.children.flatMap(row => {
    if (row.type !== 'element' || row.tagName !== 'tr') return [];
    const cells = row.children.filter(cell => cell.type === 'element' && cell.tagName === 'td');
    const venue = cells[1];
    const year = venue ? textContent(venue).match(/\b(?:19|20)\d{2}\b/)?.[0] ?? '' : '';
    return [{ year, cofirst: Boolean(cells[0] && textContent(cells[0]).includes('*')) }];
  });
}

// Inline Markdown does not carry dimensions. Read the local image header
// during server rendering so lazy loading cannot move the following text.
async function InlineFigure({ src, alt, language }: { src: string; alt: string; language: 'en' | 'zh' }) {
  const { width, height } = await localImageSize(src) ?? { width: 0, height: 0 };
  return <EntryFigures kind="inline" language={language} images={[
    { image: pathWithBasePath(src), image_alt: alt, width, height }
  ]} />;
}

async function MarkdownImage({ src, alt }: { src: string; alt: string }) {
  const size = await localImageSize(src);
  return <img src={pathWithBasePath(src)} alt={alt} loading="lazy" decoding="async"
    width={size && Math.round(size.width)} height={size && Math.round(size.height)}
    style={size && { width: size.width, height: 'auto', aspectRatio: String(size.width / size.height) }} />;
}

export async function WikiMarkdown({ language, markdown, section, highlight, guide, projects, topicContext }: Props) {
  // Keep the full poster available while using its smaller preview in the strip.
  const poster = highlight?.poster;
  const posterPath = poster?.image.replace(/poster-preview\.webp$/, 'poster.webp');
  const original = posterPath && markdown.includes(`](${posterPath})`) ? posterPath : undefined;
  const originalSize = original ? await localImageSize(original) : undefined;
  const figures: ReadingImage[] = [];
  if (highlight) {
    const seen = new Set<string>();
    for (const { image, image_alt, width, height } of [highlight, ...highlight.figures, ...(poster ? [poster] : [])]) {
      if (seen.has(image)) continue;
      seen.add(image);
      figures.push({ image: pathWithBasePath(image), image_alt, width, height,
        original: image === poster?.image && original
          ? { image: pathWithBasePath(original), ...(originalSize ?? { width, height }) }
          : undefined });
    }
  }
  const legendLanguage = markdown.includes(publicationLinkLegendTexts.zh) ? 'zh' : markdown.includes(publicationLinkLegendTexts.en) ? 'en' : undefined;
  return (
    <div className={section === 'byline' ? 'paper-author-text' : 'wiki-body'}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        remarkRehypeOptions={{ footnoteLabel: language === 'zh' ? '脚注' : 'Footnotes' }}
        rehypePlugins={[[rehypeWikiOutline, { gallery: figures.length > 0, label: language === 'zh' ? '目录' : 'Contents' }], rehypeKatex]}
        urlTransform={wikiUrlTransform}
        components={{
          figure({ className, children }) {
            if (className === 'entry-gallery') return <EntryFigures kind="paper" language={language} images={figures} />;
            return <figure className={className}>{children}</figure>;
          },
          nav({ children, className }) {
            if (className === 'wiki-article-contents') {
              if (guide) return null;
              return <ArticleContents label={language === 'zh' ? '目录' : 'Contents'}>{children}</ArticleContents>;
            }
            return <nav className={className}>{children}</nav>;
          },
          ol({ node, children, ...props }) {
            // Replace only the area list, leaving numbered prose and footnotes intact.
            if (guide) {
              const rows = node?.children.filter((child): child is Element => child.type === 'element' && child.tagName === 'li');
              if (rows?.length === guide.areas.length && rows.every((row, i) => {
                const first = row.children[0];
                const link = first?.type === 'element' && first.tagName === 'strong' ? first.children[0] : null;
                const href = guide.entries[guide.areas[i].slug].href;
                return link?.type === 'element' && link.tagName === 'a' &&
                  wikiSlugFromHref(String(link.properties.href)) === wikiSlugFromHref(href);
              })) {
                const introductions = rows.map(row => row.children.slice(1).map(textContent).join('').trim());
                return <ResearchGuide guide={guide} language={language} introductions={introductions} />;
              }
            }
            return <ol {...props}>{children}</ol>;
          },
          a({ node: _node, href, children, title, ...attributes }) {
            const raw = href || '#';
            // remark-gfm supplies IDs, ARIA labels, and data attributes for both
            // directions of a footnote link. Preserve them for native hash navigation.
            if (raw.startsWith('#user-content-fn')) {
              return <a {...attributes} href={raw} title={title} className={[attributes.className, 'wiki-link-local'].filter(Boolean).join(' ')}>{children}</a>;
            }
            const missing = raw.includes('missing=1');
            const pageLanguage = legendLanguage ?? language;
            const kind = !raw.startsWith('#') ? publicationLinkKind(raw) : undefined;
            const iconTitle = !raw.startsWith('#') ? publicationLinkTitle(raw, pageLanguage) : undefined;
            const showLegendIcon = Boolean(kind && kind !== 'pdf');
            const className = [missing ? 'redlink' : wikiSubjectClass(raw), showLegendIcon ? 'publication-resource-link' : ''].filter(Boolean).join(' ') || undefined;
            const linkTitle = missing ? 'Page does not exist yet' : title ?? iconTitle;
            // WikiHrefLink: # → local smooth-scroll color; /wiki → page morph; http → external.
            // Legend icons for OpenReview/arXiv/GitHub/publisher; real .pdf files keep wiki-link-pdf instead.
            return (
              <WikiHrefLink
                aria-label={iconTitle}
                className={className}
                href={raw}
                title={linkTitle}
              >
                {showLegendIcon ? <PublicationLinkIcon href={raw} /> : null}
                {children}
              </WikiHrefLink>
            );
          },
          img({ src, alt }) {
            return typeof src === 'string' && src ? <MarkdownImage src={src} alt={alt || ''} /> : alt;
          },
          h2({ node, id, tabIndex, children }) {
            const title = node && textContent(node);
            const heading = <h2 id={id} tabIndex={tabIndex}><span className="wiki-heading-text">{children}</span></h2>;
            if (highlight && (title === 'Related research' || title === '相关研究')) {
              return <>
                {language === 'zh'
                  ? <><span className="paper-anchor" id="section-定位" /><span className="paper-anchor" id="section-研究定位" /></>
                  : <span className="paper-anchor" id="section-placement" />}
                {heading}
              </>;
            }
            const project = projects?.find(item => item.heading === title);
            if (project) return (
              <header className="project-heading" id={'project-' + project.id}>
                {project.image && <img width="92" height="92" alt="" loading="lazy" fetchPriority="low" decoding="async"
                  srcSet={thumbnailSrcSet(project.image)} src={project.image} />}
                <div>
                  <div className="project-path">
                    <WikiLink className="wiki-subject-research" href={project.area.href}>{project.area.title}</WikiLink>
                    <span aria-hidden="true">›</span>
                    {project.subarea && <><WikiLink className="wiki-subject-research" href={project.subarea.href}>{project.subarea.title}</WikiLink><span aria-hidden="true">›</span></>}
                    <WikiLink className="wiki-subject-research" href={project.topicLink.href}>{project.topicLink.title}</WikiLink>
                  </div>
                  {heading}
                </div>
              </header>
            );
            if (topicContext && title === (language === 'zh' ? '代表性研究' : 'Representative research')) {
              return <>
                <ProblemIllustration diagram={topicContext.diagram} slug={topicContext.slug} language={language} />
                {heading}
                <div className="topic-path">
                  {topicContext.projects.map(item =>
                    <WikiLink className="wiki-subject-paper" key={item.id} href={pathWithBasePath(item.href)}>
                      <span className="topic-path-label">{language === 'zh' ? '项目' : 'Project'}</span>{' '}{item.label}
                    </WikiLink>)}
                </div>
              </>;
            }
            return heading;
          },
          h3({ id, tabIndex, children }) {
            return <h3 id={id} tabIndex={tabIndex}><span className="wiki-heading-text">{children}</span></h3>;
          },
          p({ node, children }) {
            const image = node?.children.length === 1 && node.children[0];
            if (section === 'entry' && image && image.type === 'element' && image.tagName === 'img') {
              const { src, alt } = image.properties;
              if (original && src === original) return null;
              if (typeof src === 'string' && src.startsWith('/') && !src.startsWith('//') && typeof alt === 'string' && alt) {
                return <InlineFigure src={src} alt={alt} language={language} />;
              }
            }
            if (children === publicationLinkLegendTexts.en) return <PublicationLinkLegend language="en" />;
            if (children === publicationLinkLegendTexts.zh) return <PublicationLinkLegend language="zh" />;
            const authorshipNote = children === '* Co-first authors.' || children === '* 共同第一作者。'
              || children === 'Asterisks (*) denote co-first authorship; daggers (†) denote corresponding authors.'
              || children === '星号（*）表示共同第一作者；剑号（†）表示通讯作者。';
            if (section === 'byline' && !authorshipNote) return <p>{authorNames(children)}</p>;
            return <p className={authorshipNote ? 'publication-authorship-note' : undefined}>{children}</p>;
          },
          li({ node, children, ...attributes }) {
            // Reuse the linked topic’s versioned artwork on area and question lists.
            const first = node?.children[0];
            const link = (section === 'research' || section === 'entry') && first?.type === 'element' && first.tagName === 'strong'
              ? first.children[0] : undefined;
            const slug = link?.type === 'element' && link.tagName === 'a'
              ? wikiSlugFromHref(String(link.properties.href)) : null;
            const image = slug ? getWikiPageBySlug(slug)?.data.image : null;
            if (typeof image !== 'string' || !image.startsWith('/topics/')) return <li {...attributes}>{children}</li>;
            return (
              <li className={section === 'research' ? 'wiki-research-area' : 'wiki-research-stage'}>
                <img width="108" height="108" loading="lazy" decoding="async" fetchPriority="low"
                  srcSet={thumbnailSrcSet(pathWithBasePath(image))} src={pathWithBasePath(image)} alt="" />
                <div>{children}</div>
              </li>
            );
          },
          table({ node, children, ...attributes }) {
            if (section === 'publications' && node) {
              const metadata = publicationMetadata(node);
              const years = metadata.map(item => item.year);
              const parts = Children.toArray(children).filter(isValidElement<{ children: ReactNode }>);
              const body = parts.find(part => part.type === 'tbody');
              const header = parts.find(part => part.type === 'thead');
              const rows = Children.toArray(body?.props.children).filter(isValidElement);
              if (header && years.length === rows.length && years.every(Boolean) && new Set(years).size > 1) {
                return <PublicationTable chinese={language === 'zh'} header={header} rows={rows} years={years} cofirst={metadata.map(item => item.cofirst)} />;
              }
            }
            return <table {...attributes}>{children}</table>;
          },
          td({ children }) {
            return <td>{section === 'publications' ? publicationFields(children) : renderTableLineBreaks(children)}</td>;
          },
          strong({ children }) {
            if (section === 'publications' && typeof children === 'string' && (children === 'Xinbao Qiao' || children === '乔鑫宝')) {
              return <strong><ProfileLink language={language} text={children} /></strong>;
            }
            return <strong className={children === 'Oral' ? 'publication-oral' : undefined}>{children}</strong>;
          }
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
