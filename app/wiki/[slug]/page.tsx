import { WikiLink } from '@/components/WikiLink';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EntryFigures } from '@/components/EntryFigures';
import { hasInfoboxDetails, Infobox, PaperResources } from '@/components/Infobox';
import { ArticleFacts } from '@/components/ArticleFacts';
import { HOME_SCROLL_INTRO_BY_LANG } from '@/lib/site-home-intro';
import { CvDocument } from '@/components/CvDocument';
import { ArticleTools } from '@/components/ArticleTools';
import { WikiMarkdown } from '@/components/WikiMarkdown';
import { researchProjects, resolveDiagram, resolveResearchGuide, subareaFor } from '@/lib/research-guide';
import { matchPaperByline } from '@/lib/paper-highlights';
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
  const language = isChineseSlug(page.slug) ? 'zh' : 'en';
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
  const catalog = page.data.research_parent ? getWikiPageBySlug(overview)?.data.research_guide : undefined;
  const problem = catalog?.problems[englishSlugForPage];
  const area = catalog?.areas.find(item => item.slug === englishSlugForPage);
  const areaProjects = area ? directory.filter(project =>
    area.subareas.some(row => row.problems.includes(project.problem))
  ) : [];
  const relatedProjects = directory.filter(group => group.papers.some(key => problem?.papers.includes(key)));
  const project = paper ? directory.find(group => group.papers.includes(englishSlugForPage)) : undefined;
  const trail: { href: string; label: string }[] = [];
  const seen = new Set([page.slug]);
  let child = englishSlugForPage;
  let parent = page.data.research_parent;
  while (parent && !seen.has(parent)) {
    const target = getWikiPageBySlug(parent);
    if (!target) break;
    seen.add(parent);
    const key = toEnglishSlug(parent);
    const href = pathWithBasePath('/wiki/' + encodeURIComponent(parent) + '/');
    const label = target.data.short_title || catalog?.problems[key]?.heading || target.title;
    trail.unshift({ href, label });
    // Subareas are stable sections of Research. The problem article retains
    // its original URL even when a different subarea provides the context.
    const subarea = catalog ? subareaFor(catalog, child, language) : undefined;
    if (subarea) trail.splice(1, 0, { href: subarea.href, label: subarea.title });
    child = key;
    parent = target.data.research_parent;
  }
  if (project) trail.push({ href: pathWithBasePath(project.href), label: project.label });
  const illustration = topic && page.data.image ? page.data.image : undefined;
  // A localized author line may carry links and equal-contribution marks.
  // Keep it intact, once, directly below the title.
  const localized = preprocessWikiLinks(page.content, { language });
  const byline = paper && matchPaperByline(localized);
  let articleText = byline ? localized.replace(byline[0], '') : localized;
  if (areaProjects.length) {
    const title = language === 'zh' ? '研究项目' : 'Research projects';
    const links = areaProjects.map(item => '- [' + item.heading + '](' + item.href + ')');
    articleText = articleText.replace(/^## (?:Publications|论文)$/m, heading =>
      ['## ' + title, links.join('\n'), heading].join('\n\n'));
  }
  const facts = { ...page.data };
  if (illustration) delete facts.image;
  if (paper) delete facts.occupation;
  if (byline) delete facts.authors;
  const hasFacts = hasInfoboxDetails(facts);
  const entryType = paper ? page.data.venue || page.data.publication_type || (language === 'zh' ? '论文' : 'Paper') : pageType;
  const isCvPage = page.slug === 'CV' || page.slug === 'CV_zh';
  const showContext = section === 'entry' && !page.data.research_projects && englishSlugForPage !== 'index';
  const title = (
    <h1 className={isCvPage ? 'wiki-title wiki-title-cv-sr' : 'wiki-title'}>
      {isProfile && typeof page.data.image === 'string' && (
        <img className="wiki-profile-portrait" width="64" height="64" alt="" src={pathWithBasePath(page.data.image)} />
      )}
      <WikiTitleText slug={page.slug}>
        {page.title}
      </WikiTitleText>
    </h1>
  );
  const heading = isProfile ? (
    <div className="profile-heading">
      {title}
      <div className="profile-contact">
        {page.data.links?.map(link => link.url.startsWith('mailto:') ? (
          <a href={link.url} key={link.url} title={link.label}>
            <span className="contact-address">{link.label}</span>
            <span className="contact-short">{language === 'zh' ? '邮箱' : 'Email'}</span>
          </a>
        ) : <a href={link.url} key={link.url}>{link.title || link.label}</a>)}
      </div>
    </div>
  ) : title;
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
      <div className="wiki-heading-row">
        {showContext ? (
          <div className="entry-context">
            {trail.length > 0 && (
              <nav className="entry-trail" aria-label={language === 'zh' ? '所属研究方向' : 'Research hierarchy'}>
                {trail.map(({ href, label }) => (
                  <WikiLink key={href} href={href}>{label}</WikiLink>
                ))}
              </nav>
            )}
            {(!trail.length || paper) && <span>{entryType}</span>}
          </div>
        ) : heading}
        <ArticleTools language={language} slug={page.slug} fileName={page.fileName} />
      </div>
      {showContext && title}
      {byline ? (
        <div className="paper-byline" id={language === 'zh' ? 'section-发表信息' : 'section-publication'}>
          <WikiMarkdown language={language} markdown={byline[1]} section="byline" />
        </div>
      ) : paper && page.data.authors?.length ? <p className="paper-byline-fallback">{page.data.authors.join(language === 'zh' ? '、' : ', ')}</p> : null}
      {paper && <PaperResources data={page.data} language={language} />}
      {!paper && page.data.show_summary !== false && page.summary && <p className="wiki-title-sub">{page.summary}</p>}
      <div className={hasFacts || illustration ? 'wiki-article-layout' : 'wiki-article-layout wiki-article-layout-text'}>
        {illustration && (
          <EntryFigures kind="topic" language={language} caption={page.data.image_caption}
            images={[{ image: pathWithBasePath(illustration), width: 1000, height: 1000, image_alt: page.data.image_alt || page.title }]} />
        )}
        {hasFacts && (
          <ArticleFacts label={isProfile ? (language === 'zh' ? '个人资料与照片' : 'Profile details and photos') : paper ? (language === 'zh' ? '发表信息' : 'Publication details') : (language === 'zh' ? '条目信息' : 'Page details')}>
            <Infobox data={facts} language={language} />
          </ArticleFacts>
        )}
        {isCvPage ? (
          <CvDocument language={language} />
        ) : (
          <WikiMarkdown language={language} section={section} highlight={paper ? page.data.paper_highlight : undefined}
            projects={page.data.research_projects ? directory : undefined}
            topicContext={problem ? { projects: relatedProjects, slug: englishSlugForPage, diagram: resolveDiagram(problem, language) } : undefined}
            guide={section === 'research' ? resolveResearchGuide(page.data.research_guide, language) : undefined}
            markdown={articleText} />
        )}
      </div>
      <footer className="wiki-page-meta">
        {updatedAt && <span>{updatedLabel} <time dateTime={updatedAt}>{readableDate(updatedAt)}</time></span>}
      </footer>
    </article>
  );
}
