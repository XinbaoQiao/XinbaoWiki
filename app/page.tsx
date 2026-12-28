import type { Metadata } from 'next';
import { sidebarManifest } from '@/lib/sidebar-manifest';
import { HomepagePortal } from '@/components/HomepagePortal';
import { getPaperHighlights } from '@/lib/paper-highlights.server';
import { staticHomepageUpdatesAsOf } from '@/lib/site-updates';

const title = 'Xinbao Qiao | Xinbaopedia';
const description = 'Academic homepage of Xinbao Qiao, a PhD student in Information Engineering at CUHK studying AI and Networks, Data-Centric Machine Learning and Trustworthy AI.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { type: 'website', url: '/', siteName: 'Xinbaopedia', title, description },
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
