import ReactMarkdown, { defaultUrlTransform } from 'react-markdown';
import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { EntryFigures, type ReadingImage } from '@/components/EntryFigures';
import type { PaperHighlight } from '@/lib/paper-highlights';
import { ArticleContents } from '@/components/ArticleContents';
import { ResearchGuide } from '@/components/ResearchGuide';
import type { Guide, ResearchProject } from '@/lib/research-guide';
import { WikiHrefLink } from '@/components/WikiHrefLink';
import { PublicationLinkIcon, PublicationLinkLegend, publicationLinkLegendTexts, publicationLinkKind, publicationLinkTitle } from '@/components/PublicationLinkLegend';
import { getWikiPageBySlug, pathWithBasePath, wikiSubjectClass } from '@/lib/wiki';
import type { Element } from 'hast';
import { PublicationTable } from '@/components/PublicationTable';
import { wikiSlugFromHref } from '@/lib/wiki-view-transition';
import { rehypeWikiOutline, textContent } from '@/lib/wiki-outline';

type TopicContext = { mapHref: string; state: string; projects: ResearchProject[]; area: boolean };
type Props = { projects?: ResearchProject[]; topicContext?: TopicContext; guide?: Guide; highlight?: PaperHighlight; section?: string; editLabel: string; markdown: string; sourceHref?: string };


function wikiUrlTransform(value: string) {
  if (/^tel:/i.test(value)) return value;
  return defaultUrlTransform(value);
}

function editLink(sourceHref: string | undefined, label: string) {
  if (!sourceHref) return null;
  return (
    <span className="edit-link">
      <a href={sourceHref} target="_blank" rel="noreferrer">{label}</a>
    </span>
  );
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
      {Children.toArray(resources ? field.filter(isValidElement) : field)}
    </span>;
  });
}

function publicationYears(table: Element) {
  const body = table.children.find(child => child.type === 'element' && child.tagName === 'tbody');
  if (body?.type !== 'element') return [];
  return body.children.flatMap(row => {
    if (row.type !== 'element' || row.tagName !== 'tr') return [];
    const cells = row.children.filter(cell => cell.type === 'element' && cell.tagName === 'td');
    const venue = cells[1];
    return [venue ? textContent(venue).match(/\b(?:19|20)\d{2}\b/)?.[0] ?? '' : ''];
  });
}

export function WikiMarkdown({ editLabel, markdown, sourceHref, section, highlight, guide, projects, topicContext }: Props) {
  const language = editLabel === '编辑' ? 'zh' : 'en';
  // Keep the full poster available while using its smaller preview in the strip.
  const poster = highlight?.poster;
  const posterPath = poster?.image.replace(/poster-preview\.webp$/, 'poster.webp');
  const original = posterPath && markdown.includes(`](${posterPath})`) ? posterPath : undefined;
  const figures: ReadingImage[] = [];
  if (highlight) {
    const seen = new Set<string>();
    for (const { image, image_alt, width, height } of [highlight, ...highlight.figures, ...(poster ? [poster] : [])]) {
      if (seen.has(image)) continue;
      seen.add(image);
      figures.push({ image: pathWithBasePath(image), image_alt, width, height,
        original: image === poster?.image && original ? pathWithBasePath(original) : undefined });
    }
  }
  const legendLanguage = markdown.includes(publicationLinkLegendTexts.zh) ? 'zh' : markdown.includes(publicationLinkLegendTexts.en) ? 'en' : undefined;
  return (
    <div className="wiki-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        remarkRehypeOptions={{ footnoteLabel: editLabel === '编辑' ? '脚注' : 'Footnotes' }}
        rehypePlugins={[[rehypeWikiOutline, { gallery: figures.length > 0, label: editLabel === '编辑' ? '目录' : 'Contents' }], rehypeKatex]}
        urlTransform={wikiUrlTransform}
        components={{
          figure({ className, children }) {
            if (className === 'entry-gallery') return <EntryFigures kind="paper" language={language} images={figures} />;
            return <figure className={className}>{children}</figure>;
          },
          nav({ children, className }) {
            if (className === 'wiki-article-contents') {
              if (guide) return null;
              return <ArticleContents label={editLabel === '编辑' ? '目录' : 'Contents'}>{children}</ArticleContents>;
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
                return <>
                  <ResearchGuide guide={guide} language={language} />
                  <noscript><ol {...props}>{children}</ol></noscript>
                </>;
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
            const pageLanguage = legendLanguage ?? (editLabel === '编辑' ? 'zh' : 'en');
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
            const safeSrc = typeof src === 'string' ? pathWithBasePath(src) : '';
            return <img src={safeSrc} alt={alt || ''} loading="lazy" decoding="async" />;
          },
          h2({ node, id, tabIndex, children }) {
            const title = node && textContent(node);
            const heading = <h2 id={id} tabIndex={tabIndex}><span className="wiki-heading-text">{children}</span>{editLink(sourceHref, editLabel)}</h2>;
            const project = projects?.find(item => item.heading === title);
            if (project) return (
              <header className="project-heading" id={'project-' + project.id}>
                {project.image && <img src={project.image} width="92" height="92" alt="" decoding="async" />}
                <div>
                  <div className="project-path">
                    <a className="wiki-subject-research" href={project.area.href}>{project.area.title}</a>
                    <span aria-hidden="true">›</span>
                    <a className="wiki-subject-research" href={project.topicLink.href}>{project.topicLink.title}</a>
                  </div>
                  {heading}
                </div>
              </header>
            );
            if (topicContext && !topicContext.area && title === (language === 'zh' ? '代表性研究' : 'Representative research')) {
              return <>
                {heading}
                <div className="topic-path">
                  <a href={topicContext.mapHref + '?guide=' + encodeURIComponent(topicContext.state) + '#guide-reading'}>
                    {language === 'zh' ? '查看图解' : 'Illustrated example'}
                  </a>
                  {topicContext.projects.map(item =>
                    <a className="wiki-subject-paper" key={item.id} href={pathWithBasePath(item.href)}>
                      {language === 'zh' ? '项目 · ' : 'Project · '}{item.label}
                    </a>)}
                </div>
              </>;
            }
            return heading;
          },
          h3({ id, tabIndex, children }) {
            return <h3 id={id} tabIndex={tabIndex}><span className="wiki-heading-text">{children}</span>{editLink(sourceHref, editLabel)}</h3>;
          },
          p({ node, children }) {
            const image = node?.children.length === 1 && node.children[0];
            if (section === 'entry' && image && image.type === 'element' && image.tagName === 'img') {
              const { src, alt } = image.properties;
              if (original && src === original) return null;
              if (typeof src === 'string' && src.startsWith('/') && !src.startsWith('//') && typeof alt === 'string' && alt) {
                return <EntryFigures kind="inline" language={language} images={[
                  { image: pathWithBasePath(src), image_alt: alt, width: 0, height: 0 }
                ]} />;
              }
            }
            if (children === publicationLinkLegendTexts.en) return <PublicationLinkLegend language="en" />;
            if (children === publicationLinkLegendTexts.zh) return <PublicationLinkLegend language="zh" />;
            const authorshipNote = children === '* Co-first authors.' || children === '* 共同第一作者。'
              || children === 'Asterisks (*) denote co-first authorship; daggers (†) denote corresponding authors.'
              || children === '星号（*）表示共同第一作者；剑号（†）表示通讯作者。';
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
                <img width="108" height="108" src={pathWithBasePath(image)} alt="" decoding="async" />
                <div>{children}
                  {topicContext?.area && slug && (
                    <a className="topic-example" href={topicContext.mapHref + '?guide=' + encodeURIComponent(slug.replace(/_zh$/, '')) + '#guide-reading'}>
                      {language === 'zh' ? '查看图解' : 'Illustrated example'}
                    </a>
                  )}
                </div>
              </li>
            );
          },
          table({ node, children, ...attributes }) {
            if (section === 'publications' && node) {
              const years = publicationYears(node);
              const parts = Children.toArray(children).filter(isValidElement<{ children: ReactNode }>);
              const body = parts.find(part => part.type === 'tbody');
              const header = parts.find(part => part.type === 'thead');
              const rows = Children.toArray(body?.props.children).filter(isValidElement);
              if (header && years.length === rows.length && years.every(Boolean) && new Set(years).size > 1) {
                return <PublicationTable chinese={editLabel === '编辑'} header={header} rows={rows} years={years} />;
              }
            }
            return <table {...attributes}>{children}</table>;
          },
          td({ children }) {
            return <td>{section === 'publications' ? publicationFields(children) : renderTableLineBreaks(children)}</td>;
          },
          strong({ children }) {
            return <strong className={children === 'Oral' ? 'publication-oral' : undefined}>{children}</strong>;
          }
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
