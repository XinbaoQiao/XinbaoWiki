'use client';

import { useChineseArchive } from '@/components/useChineseArchive';

import { useCallback, useLayoutEffect, useRef } from 'react';
import { WikiLink } from '@/components/WikiLink';
import { usePathname } from 'next/navigation';
import type { LocalizedText, SiteLanguage } from '@/lib/site-navigation';

export type SidebarNavItem = {
  slug: string;
  localizedSlug: Record<SiteLanguage, string>;
  href: Record<SiteLanguage, string>;
  label: LocalizedText;
  pageTitle: LocalizedText;
};

export type SidebarNavSection = {
  key: string;
  label: LocalizedText;
  links: SidebarNavItem[];
};

type SidebarLanguage = SiteLanguage;

type Props = {
  sections: SidebarNavSection[];
};

const sectionLabels = {
  navigation: { en: 'Navigation', zh: '导航' },
  updates: { en: 'Updates', zh: '更新' },
  feed: { en: 'Latest updates', zh: '最新动态' }
} satisfies Record<string, LocalizedText>;

function withBasePath(pathname: string) {
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');
  return basePath && pathname.startsWith('/') ? basePath + pathname : pathname;
}

function isChineseSlug(slug: string) {
  return slug === 'Qiao_Xinbao_zh' || slug.endsWith('_zh');
}

function activeSlug(pathname: string) {
  const decoded = decodeURIComponent(pathname);
  const parts = decoded.replace(/\/+$/, '').split('/').filter(Boolean);
  const wikiIndex = parts.lastIndexOf('wiki');
  if (wikiIndex >= 0 && parts[wikiIndex + 1]) return parts[wikiIndex + 1];
  return parts.at(-1) === 'updates' ? 'Updates' : 'Xinbao_Qiao';
}

function SidebarSections({
  currentSlug,
  language,
  sections
}: {
  currentSlug: string;
  language: SidebarLanguage;
  sections: SidebarNavSection[];
}) {
  const currentPage = (item: SidebarNavItem) => item.localizedSlug[language] === currentSlug ? 'page' : undefined;
  const rootRef = useRef<HTMLDivElement>(null);
  const pendingRef = useRef<HTMLAnchorElement | null>(null);
  const previousRef = useRef<{ y: number; height: number } | null>(null);
  const align = useCallback((motion: boolean, target?: HTMLAnchorElement | null) => {
    const root = rootRef.current;
    const link = target ?? pendingRef.current ?? root?.querySelector<HTMLAnchorElement>('a[aria-current="page"]');
    if (!root || !link || !link.getClientRects().length) {
      if (root) delete root.dataset.markerReady;
      previousRef.current = null;
      return;
    }
    const box = link.getBoundingClientRect();
    const next = { y: box.top - root.getBoundingClientRect().top + root.scrollTop, height: box.height };
    const previous = previousRef.current;
    if (previous?.y === next.y && previous.height === next.height) return;
    root.style.setProperty('--sidebar-marker-duration', motion && previous ? '320ms' : '0ms');
    root.style.setProperty('--sidebar-marker-y', `${next.y}px`);
    root.style.setProperty('--sidebar-marker-height', `${next.height}px`);
    root.dataset.markerReady = '';
    previousRef.current = next;
  }, []);
  useLayoutEffect(() => { pendingRef.current = null; align(true); }, [currentSlug, language, align]);
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new ResizeObserver(() => align(false));
    observer.observe(root);
    root.querySelectorAll('a').forEach(link => observer.observe(link));
    return () => observer.disconnect();
  }, [align]);

  return (
    <div className="wiki-sidebar-content" ref={rootRef} onClickCapture={(event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a');
      if (!link || !event.currentTarget.contains(link)) return;
      pendingRef.current = link;
      align(true, link);
    }}>
      <span className="wiki-sidebar-current-marker" aria-hidden="true" />
      {sections.map((section) => (
        <div key={section.key} data-sidebar-section={section.key}>
          <h4>{section.label[language]}</h4>
          <ul>
            {section.links.map((item) => (
              <li key={item.slug}>
                <WikiLink
                  primary={section.key === 'navigation' && !currentPage(item)}
                  aria-current={currentPage(item)}
                  href={withBasePath(item.href[language])}
                  titleMorphSlug={item.localizedSlug[language]}
                  titleMorphDestTitle={item.pageTitle[language]}
                >
                  {item.label[language]}
                </WikiLink>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <h4>{sectionLabels.updates[language]}</h4>
      <ul>
        <li><WikiLink href={withBasePath(language === 'zh' ? '/updates/#updates-zh' : '/updates/')} aria-current={currentSlug === 'Updates' ? 'page' : undefined} titleMorphSlug="Updates"><span className="update-long">{sectionLabels.feed[language]}</span><span className="update-short">{language === 'zh' ? '动态' : 'Updates'}</span></WikiLink></li>
      </ul>
    </div>
  );
}

export function SidebarClient({ sections }: Props) {
  const pathname = usePathname() || '';
  const currentSlug = activeSlug(pathname);
  const language: SidebarLanguage = useChineseArchive() || isChineseSlug(currentSlug) ? 'zh' : 'en';
  return (
    <nav className="wiki-sidebar wiki-sidebar-desktop" aria-label={sectionLabels.navigation[language]}>
      <SidebarSections currentSlug={currentSlug} language={language} sections={sections} />
    </nav>
  );
}
