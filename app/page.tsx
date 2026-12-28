import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { sidebarManifest } from '@/lib/sidebar-manifest';
import { HomepagePortal } from '@/components/HomepagePortal';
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
  return (
    <HomepagePortal
      navigation={sidebarManifest().find(section => section.key === 'navigation')?.links ?? []}
      paperHighlights={getPaperHighlights()}
      updatesAsOf={staticHomepageUpdatesAsOf()}
    />
  );
}
