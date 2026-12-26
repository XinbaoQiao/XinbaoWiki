import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EntryFigures } from '@/components/EntryFigures';
import { hasInfoboxDetails, Infobox, PaperResources } from '@/components/Infobox';
import { ArticleFacts } from '@/components/ArticleFacts';
import { HOME_SCROLL_INTRO_BY_LANG } from '@/lib/site-home-intro';
import { CvDocument } from '@/components/CvDocument';
import { WikiMarkdown } from '@/components/WikiMarkdown';
import { researchProjects, resolveResearchGuide } from '@/lib/research-guide';
import { WikiTitleText } from '@/components/WikiTitleText';
import {
  getPublicWikiSlugs,
  getWikiPageBySlug,
  isChineseSlug,
  pathWithBasePath,
  preprocessWikiLinks,
  toChineseSlug,
  toEnglishSlug,
  wikiConceptType
} from '@/lib/wiki';

export const dynamicParams = true;
type Props = { params: Promise<{ slug: string }> };

function validDate(value: unknown) {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed || Number.isNaN(Date.parse(trimmed))) return undefined;
  return trimmed;
}

function frontmatterTags(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0) : [];
}

function pageModifiedDate(data: { [key: string]: unknown }) {
  return validDate(data.modified) || validDate(data.updatedAt) || validDate(data.updated_at) || validDate(data.timestamp);
}

function readableDate(value: string) {
  return value.slice(0, 10);
}

export function generateStaticParams() { return getPublicWikiSlugs().map((slug) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getWikiPageBySlug(slug);
  if (!page) return { title: 'Page not found' };
  const description = page.summary || `Wiki page: ${page.title}`;
  const canonical = `/wiki/${encodeURIComponent(page.slug)}/`;
  const language = isChineseSlug(page.slug) ? 'zh-CN' : 'en';
  const locale = language === 'zh-CN' ? 'zh_CN' : 'en_US';
  const siteImage = pathWithBasePath('/xinbaopedia-icon.png');
  const publishedTime = validDate(page.data.timestamp);
  const modifiedTime = pageModifiedDate(page.data);
  const tags = frontmatterTags(page.data.tags);
  const englishSlug = toEnglishSlug(page.slug);
  const chineseSlug = toChineseSlug(page.slug);
  const languages: Record<string, string> = {
    'x-default': `/wiki/${encodeURIComponent(englishSlug)}/`
  };
  if (getWikiPageBySlug(englishSlug)) languages.en = `/wiki/${encodeURIComponent(englishSlug)}/`;
  if (getWikiPageBySlug(chineseSlug)) languages['zh-CN'] = `/wiki/${encodeURIComponent(chineseSlug)}/`;
  return {
    title: page.title,
    description,
    alternates: {
      canonical,
      languages
    },
    openGraph: {
      type: 'article',
      url: canonical,
      title: page.title,
      description,
      siteName: 'Xinbaopedia',
      locale,
      alternateLocale: locale === 'zh_CN' ? ['en_US'] : ['zh_CN'],
      images: [siteImage],
      publishedTime,
      modifiedTime,
      tags
    },
    twitter: {
      card: 'summary',
      title: page.title,
      description,
      images: [siteImage]
    },
    other: {
      'content-language': language
    }
  };
}

export default async function WikiPage({ params }: Props) {
  const { slug } = await params;
  const page = getWikiPageBySlug(slug);
  if (!page) notFound();
  const sourceHref = `https://github.com/XinbaoQiao/XinbaoWiki/edit/main/wiki/${encodeURIComponent(page.fileName)}`;
  const language = isChineseSlug(page.slug) ? 'zh' : 'en';
  const editLabel = language === 'zh' ? '编辑' : 'edit';
  const updatedAt = pageModifiedDate(page.data);
  const updatedLabel = language === 'zh' ? '最后更新' : 'Last updated';
  const pageType = wikiConceptType(page.data, page.slug);
  const isProfile = page.slug === HOME_SCROLL_INTRO_BY_LANG[language].slug;
  const englishSlugForPage = toEnglishSlug(page.slug);
  const section = isProfile ? 'profile' : (['Research', 'Publications', 'CV'].includes(englishSlugForPage) ? englishSlugForPage.toLowerCase() : 'entry');
  const paper = pageType === 'publication';
  const topic = section === 'entry' && (page.data.tags?.includes('topic') || page.data.image?.startsWith('/topics/'));
  const overview = language === 'zh' ? 'Research_zh' : 'Research';
  const directory = page.data.research_projects || topic || paper ? researchProjects(language) : [];
  const catalog = topic || paper ? getWikiPageBySlug(overview)?.data.research_guide : undefined;
  const state = catalog?.areas.find(area => area.slug === englishSlugForPage)?.initial ??
    (topic ? englishSlugForPage : paper && page.data.research_parent ? toEnglishSlug(page.data.research_parent) : undefined);
  const diagrams = catalog && state ? catalog.topics[state] : undefined;
  const mapHref = pathWithBasePath('/wiki/' + overview + '/');
  const relatedProjects = directory.filter(group => group.papers.some(key => diagrams?.papers.includes(key)));
  const project = paper ? directory.find(group => group.papers.includes(englishSlugForPage)) : undefined;
  const trail: { href: string; label: string }[] = [];
  const seen = new Set([page.slug]);
  let parent = page.data.research_parent;
  while (parent && !seen.has(parent)) {
    const target = getWikiPageBySlug(parent);
    if (!target) break;
    seen.add(parent);
    const href = parent === overview && state && diagrams
      ? mapHref + '?guide=' + encodeURIComponent(state)
      : pathWithBasePath('/wiki/' + encodeURIComponent(parent) + '/');
    trail.unshift({ href, label: target.data.short_title || target.title });
    parent = target.data.research_parent;
  }
  if (project) trail.push({ href: pathWithBasePath(project.href), label: project.label });
  const illustration = topic && page.data.image ? page.data.image : undefined;
  const facts = illustration ? { ...page.data, image: undefined } : page.data;
  const hasFacts = hasInfoboxDetails(facts);
  const entryType = paper ? page.data.venue || page.data.publication_type || (language === 'zh' ? '论文' : 'Paper') : pageType;
  const isCvPage = page.slug === 'CV' || page.slug === 'CV_zh';
  return (
    <article
      className={isCvPage ? 'wiki-page wiki-page-cv' : 'wiki-page'}
      data-section={section}
      data-topic={topic || undefined}
      data-projects={page.data.research_projects ? true : undefined}
      data-page-language={language}
      data-page-slug={page.slug}
      data-page-type={pageType}
      lang={language === 'zh' ? 'zh-CN' : 'en'}
    >
      {section === 'entry' && (
        <div className="entry-context">
          {trail.length > 0 && (
            <nav className="entry-trail" aria-label={language === 'zh' ? '所属研究方向' : 'Research hierarchy'}>
              {trail.map(({ href, label }) => (
                <a key={href} href={href}>{label}</a>
              ))}
            </nav>
          )}
          {(!trail.length || paper) && <span>{entryType}</span>}
          {updatedAt && <span>{updatedLabel} <time dateTime={updatedAt}>{readableDate(updatedAt)}</time></span>}
          <span className="edit-link"><a href={sourceHref} target="_blank" rel="noreferrer">{editLabel}</a></span>
        </div>
      )}
      <h1 className={isCvPage ? 'wiki-title wiki-title-cv-sr' : 'wiki-title'}>
        {isProfile && typeof page.data.image === 'string' && (
          <img className="wiki-profile-portrait" width="64" height="64" alt="" src={pathWithBasePath(page.data.image)} />
        )}
        <WikiTitleText slug={page.slug}>
          {page.title}
        </WikiTitleText>
        {!isCvPage && section !== 'entry' && (
          <span className="edit-link">
            <a href={sourceHref} target="_blank" rel="noreferrer">{editLabel}</a>
          </span>
        )}
      </h1>
      {!isCvPage && section !== 'entry' && updatedAt && (
        <p className="wiki-page-meta">
          {updatedLabel} <time dateTime={updatedAt}>{readableDate(updatedAt)}</time>
        </p>
      )}
      {paper && <PaperResources data={page.data} language={language} />}
      {!paper && page.data.show_summary !== false && page.summary && <p className="wiki-title-sub">{page.summary}</p>}
      <div className={hasFacts || illustration ? 'wiki-article-layout' : 'wiki-article-layout wiki-article-layout-text'}>
        {illustration && (
          <EntryFigures kind="topic" language={language} caption={page.data.image_caption}
            images={[{ image: pathWithBasePath(illustration), width: 1000, height: 1000, image_alt: page.data.image_alt || page.title }]} />
        )}
        {hasFacts && (
          <ArticleFacts label={isProfile ? (language === 'zh' ? '个人资料与照片' : 'Profile details and photos') : paper ? (language === 'zh' ? '作者与发表信息' : 'Authors and publication details') : (language === 'zh' ? '条目信息' : 'Page details')}>
            <Infobox data={facts} language={language} />
          </ArticleFacts>
        )}
        {isCvPage ? (
          <CvDocument editLabel={editLabel} language={language === 'zh' ? 'zh' : 'en'} sourceHref={sourceHref} />
        ) : (
          <WikiMarkdown editLabel={editLabel} section={section} highlight={paper ? page.data.paper_highlight : undefined}
            projects={page.data.research_projects ? directory : undefined}
            topicContext={topic && state && diagrams ? {
              mapHref, state, projects: relatedProjects,
              area: !!catalog?.areas.some(area => area.slug === englishSlugForPage)
            } : undefined}
            guide={section === 'research' ? resolveResearchGuide(page.data.research_guide, language) : undefined}
            sourceHref={sourceHref} markdown={preprocessWikiLinks(page.content, { language })} />
        )}
      </div>
    </article>
  );
}
