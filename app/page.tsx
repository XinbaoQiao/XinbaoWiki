import type { Metadata } from 'next';
import { HomepagePortal } from '@/components/HomepagePortal';
import { pathWithBasePath } from '@/lib/wiki';
import { getPaperHighlights } from '@/lib/paper-highlights.server';
import { staticHomepageUpdatesAsOf } from '@/lib/site-updates';

const title = 'Xinbao Qiao | Xinbaopedia';
const description = 'Academic homepage of Xinbao Qiao, a PhD student in Information Engineering at CUHK working on data-centric machine learning, networked AI, and trustworthy AI.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { type: 'website', url: '/', siteName: 'Xinbaopedia', title, description },
  twitter: { card: 'summary', title, description }
};

export default function HomePage() {
  const directoryHref = pathWithBasePath('/portal-directory.json');
  return (
    <>
      <link rel="preload" href={directoryHref} as="fetch" crossOrigin="anonymous" />
      <HomepagePortal
        paperHighlights={getPaperHighlights()}
        updatesAsOf={staticHomepageUpdatesAsOf()}
      />
    </>
  );
}
