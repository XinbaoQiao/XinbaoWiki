'use client';

import { usePathname } from 'next/navigation';
import { isProfileSection, ProfileNavigation } from '@/components/ProfileNavigation';

const GITHUB_BASE = 'https://github.com/XinbaoQiao/XinbaoWiki';
const labels = {
  en: {
    aria: 'Article tools',
    article: 'Article',
    talk: 'Talk',
    talkTitle: 'Open a GitHub issue to discuss this page',
    source: 'View source',
    sourceTitle: 'View the source repository on GitHub',
    history: 'History',
    historyTitle: "View this page's commit history",
    tools: 'Page tools',
    edit: 'Edit this page'
  },
  zh: {
    aria: '条目工具',
    article: '条目',
    talk: '讨论',
    talkTitle: '在 GitHub 上讨论此页面',
    source: '查看源代码',
    sourceTitle: '在 GitHub 上查看源码仓库',
    history: '历史',
    historyTitle: '查看此页面的提交历史',
    tools: '条目工具',
    edit: '编辑此页'
  }
};

function activeSlug(pathname: string) {
  const decoded = decodeURIComponent(pathname);
  const parts = decoded.replace(/\/+$/, '').split('/').filter(Boolean);
  const wikiIndex = parts.lastIndexOf('wiki');
  return wikiIndex >= 0 && parts[wikiIndex + 1] ? parts[wikiIndex + 1] : 'Xinbao_Qiao';
}

function isChineseSlug(slug: string) {
  return slug === 'Qiao_Xinbao_zh' || slug.endsWith('_zh');
}

export function ArticleTabs() {
  const pathname = usePathname() || '';
  if (!decodeURIComponent(pathname).split('/').includes('wiki')) return null;

  const slug = activeSlug(pathname);
  const language = isChineseSlug(slug) ? 'zh' : 'en';
  const copy = labels[language];
  const profile = isProfileSection(slug, language);
  const fileName = `${slug}.md`;
  const talk = `${GITHUB_BASE}/issues/new?title=${encodeURIComponent(`Talk: ${slug}`)}`;
  const source = GITHUB_BASE;
  const history = `${GITHUB_BASE}/commits/main/wiki/${encodeURIComponent(fileName)}`;
  const edit = `${GITHUB_BASE}/edit/main/wiki/${encodeURIComponent(fileName)}`;

  return (
    <nav className="wiki-tabs" data-profile={profile || undefined} aria-label={copy.aria}>
      <div className="wiki-tabs-inner">
        <div className="wiki-tabs-content">
          <div className="wiki-tabs-primary">
            {profile ? <ProfileNavigation language={language} current={slug} /> : (
              <a aria-current="page" href="#" className="active">{copy.article}</a>
            )}
            <a
              className="external"
              href={talk}
              target="_blank"
              rel="noreferrer"
              title={copy.talkTitle}
            >
              {copy.talk}
            </a>
          </div>
          <div className="wiki-tabs-actions">
            <a
              className="external"
              href={source}
              target="_blank"
              rel="noreferrer"
              title={copy.sourceTitle}
            >
              {copy.source}
            </a>
            <a
              className="external"
              href={history}
              target="_blank"
              rel="noreferrer"
              title={copy.historyTitle}
            >
              {copy.history}
            </a>
          </div>
          <details key={slug} className="wiki-tabs-mobile-tools">
            <summary title={copy.tools} aria-label={copy.tools}>
              <span>{copy.tools}</span>
              {profile && <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <circle cx="4" cy="10" r="1.7" /><circle cx="10" cy="10" r="1.7" /><circle cx="16" cy="10" r="1.7" />
              </svg>}
            </summary>
            <div className="wiki-tabs-tools-menu">
              <a className="external" href={talk} target="_blank" rel="noreferrer" title={copy.talkTitle}>{copy.talk}</a>
              <a className="external" href={edit} target="_blank" rel="noreferrer">{copy.edit}</a>
              <a className="external" href={source} target="_blank" rel="noreferrer" title={copy.sourceTitle}>{copy.source}</a>
              <a className="external" href={history} target="_blank" rel="noreferrer" title={copy.historyTitle}>{copy.history}</a>
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
}
