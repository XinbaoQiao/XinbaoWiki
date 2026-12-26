import type { Metadata } from 'next';
import { sidebarManifest } from '@/components/Sidebar';
import { HomepagePortal } from '@/components/HomepagePortal';
import { pathWithBasePath } from '@/lib/wiki';
import { siteConfig } from '@/lib/site-config';
import { getPaperHighlights } from '@/lib/paper-highlights.server';
import { staticHomepageUpdatesAsOf } from '@/lib/site-updates';

const title = siteConfig.ownerName.en + " | MyWiki";
const description = siteConfig.description;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { type: 'website', url: '/', siteName: 'MyWiki', title, description },
  twitter: { card: 'summary', title, description }
};

export default function HomePage() {
  const directoryHref = pathWithBasePath('/portal-directory.json');
  return (
    <>
      <link rel="preload" href={directoryHref} as="fetch" crossOrigin="anonymous" />
      <HomepagePortal
        navigation={sidebarManifest().find(section => section.key === 'navigation')?.links ?? []}
        paperHighlights={getPaperHighlights()}
        updatesAsOf={staticHomepageUpdatesAsOf()}
      />
    </>
  );
}
