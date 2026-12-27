import { ProfileLink } from '@/components/ProfileLink';
import { WikiLink } from '@/components/WikiLink';
import { WikiTitleText } from '@/components/WikiTitleText';
import { PaperAcceptancePreview } from '@/components/PaperAcceptancePreview';
import { wikiSlugFromHref } from '@/lib/wiki-view-transition';
import type { Metadata } from 'next';
import { siteUpdates } from '@/lib/site-updates';
import { pathWithBasePath } from '@/lib/wiki';
import styles from './updates.module.css';

export const metadata: Metadata = {
  title: 'Updates',
  description: 'Recent academic milestones and research updates from Xinbao Qiao.',
  alternates: { canonical: '/updates/' }
};

const sectionCopy = {
  en: { heading: 'Latest updates', years: 'Jump to year', feed: 'Atom feed', note: 'Paste this link into a feed reader to subscribe. A browser may display the XML source.' },
  zh: { heading: '最新动态', years: '按年份跳转', feed: 'Atom 订阅源', note: '将链接粘贴到阅读器即可订阅。用浏览器打开时可能会看到 XML 源码。' }
};

export default function UpdatesPage() {
  return (
    <article className={`wiki-page ${styles.page}`} data-page-slug="Updates">
      {(['en', 'zh'] as const).map((language) => {
        const copy = sectionCopy[language];
        const id = `updates-${language}`;
        const latestAcceptance = siteUpdates[language].find((item) => item.papers?.length);
        const years = [...new Set(siteUpdates[language].map((item) => item.dateTime.slice(0, 4)))];
        return (
          <section aria-labelledby={`${id}-title`} className={styles.edition} id={id} key={language} lang={language === 'zh' ? 'zh-CN' : 'en'}>
            <h1 className="wiki-title" id={`${id}-title`}>
              <WikiTitleText slug="Updates">{copy.heading}</WikiTitleText>
            </h1>
            <div className={styles.toolbar}>
              <nav aria-label={copy.years}>
                {years.map((year) => <a href={`#${id}-${year}`} key={year}>{year}</a>)}
              </nav>
              <a href={language === 'zh' ? '#updates-en' : '#updates-zh'} lang={language === 'zh' ? 'en' : 'zh-CN'}>
                {language === 'zh' ? 'English' : '中文'}
              </a>
            </div>
            {years.map((year) => (
              <div className={styles.year} key={year}>
                <h2 id={`${id}-${year}`} tabIndex={-1}>{year}</h2>
                <ol aria-label={year} className={styles.list}>
                  {siteUpdates[language].filter((item) => item.dateTime.startsWith(year)).map((item) => (
                    <li key={`${item.dateTime}-${item.title}`}>
                      <time dateTime={item.dateTime}>{item.date}</time>
                      <div>
                        <WikiLink className={styles.headline} href={pathWithBasePath(item.href)} titleMorphSlug={wikiSlugFromHref(item.href)} titleMorphDestTitle={item.title}>{item.headline ?? item.title}</WikiLink>
                        {item.detail && (!item.papers || item === latestAcceptance) && <p><ProfileLink language={language} text={item.detail} /></p>}
                        {item.papers && <PaperAcceptancePreview papers={item.papers} acceptanceLinks={item.acceptanceLinks} language={language} defaultOpen={item === latestAcceptance} />}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
            <aside className={styles.subscribe}>
              <a href={pathWithBasePath('/feed.xml')}>{copy.feed}</a> {copy.note}
            </aside>
          </section>
        );
      })}
    </article>
  );
}
