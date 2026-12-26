import { WikiLink } from '@/components/WikiLink';
import { HOME_SCROLL_INTRO_BY_LANG, type HomeScrollIntroLanguage } from '@/lib/site-home-intro';

function withBasePath(pathname: string) {
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');
  return basePath ? `${basePath}${pathname}` : pathname;
}

const profileLinks = [
  { slug: '', en: 'Profile', zh: '简介', icon: 'M19 21v-2a7 5 0 0 0-14 0v2M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0' },
  { slug: 'Research', en: 'Research', zh: '研究', icon: 'M10 7 6 15m8-8 4 8M8 18h8M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0m14 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0' },
  { slug: 'Publications', en: 'Publications', zh: '论文', icon: 'M4 3h4v18H4zM8 5h4v16H8zm5 1 4-1 4 15-4 1z' },
  { slug: 'CV', en: 'CV', zh: '简历', icon: 'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6' }
] as const;

function destinationFor(slug: string, language: HomeScrollIntroLanguage) {
  return slug ? slug + (language === 'zh' ? '_zh' : '') : HOME_SCROLL_INTRO_BY_LANG[language].slug;
}

export function isProfileSection(slug: string, language: HomeScrollIntroLanguage) {
  return profileLinks.some(link => destinationFor(link.slug, language) === slug);
}

export function ProfileNavigation({ language, current }: { language: HomeScrollIntroLanguage; current?: string }) {
  return (
    <nav className={current ? 'wiki-section-links' : 'wiki-portal-profile-links'} aria-label={language === 'zh' ? '学术资料' : 'Academic profile'}>
      {profileLinks.map(({ slug, icon, ...labels }) => {
        const destination = destinationFor(slug, language);
        return (
          <WikiLink href={withBasePath(`/wiki/${destination}/`)} key={destination} aria-current={current === destination ? 'page' : undefined}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d={icon} />
            </svg>
            {labels[language]}
          </WikiLink>
        );
      })}
    </nav>
  );
}
