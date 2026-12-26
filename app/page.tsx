import type { Metadata } from 'next';
import { WikiLink } from '@/components/WikiLink';
import { HomepagePortal } from '@/components/HomepagePortal';
import { pathWithBasePath } from '@/lib/wiki';
import { siteConfig } from '@/lib/site-config';
import { getPaperHighlights } from '@/lib/paper-highlights.server';
import { getManifestWikiPage } from '@/lib/wiki-manifest';
import { HOME_SCROLL_INTRO_BY_LANG } from '@/lib/site-home-intro';
import { staticHomepageUpdatesAsOf } from '@/lib/site-updates';

const title = siteConfig.ownerName.en + " | MyWiki";
const description = siteConfig.description;
const profileIntros = { en: '', zh: '' };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { type: 'website', url: '/', siteName: 'MyWiki', title, description },
  twitter: { card: 'summary', title, description }
};

function homepageProfile(language: 'en' | 'zh') {
  const { slug } = HOME_SCROLL_INTRO_BY_LANG[language];
  const page = getManifestWikiPage(slug);
  if (!page) throw new Error(`Missing homepage profile ${slug}`);
  return {
    summary: profileIntros[language] || page.summary,
    portrait: page.data.image ? pathWithBasePath(page.data.image) : null,
    portraitAlt: page.data.image_alt || page.title
  };
}

export default function HomePage() {
  const directoryHref = pathWithBasePath('/portal-directory.json');
  return (
    <>
      <link rel="preload" href={directoryHref} as="fetch" crossOrigin="anonymous" />
      <HomepagePortal
        profiles={{ en: homepageProfile('en'), zh: homepageProfile('zh') }}
        paperHighlights={getPaperHighlights()}
        updatesAsOf={staticHomepageUpdatesAsOf()}
      />
    </>
  );
}
