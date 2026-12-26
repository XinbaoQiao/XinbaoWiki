import type { Metadata } from 'next';
import { WikiLink } from '@/components/WikiLink';
import { HomepagePortal } from '@/components/HomepagePortal';
import { pathWithBasePath } from '@/lib/wiki';
import { getPaperHighlights } from '@/lib/paper-highlights.server';
import { getManifestWikiPage } from '@/lib/wiki-manifest';
import { HOME_SCROLL_INTRO_BY_LANG } from '@/lib/site-home-intro';
import { staticHomepageUpdatesAsOf } from '@/lib/site-updates';

const title = 'Xinbao Qiao | Xinbaopedia';
const description = 'Xinbao Qiao is a PhD student in Information Engineering at The Chinese University of Hong Kong. He studies how network bandwidth and training data shape what AI models learn.';
const profileIntros = {
  en: (
    <>
      <strong>Xinbao Qiao</strong> is a PhD student in Information Engineering at The Chinese University of Hong Kong. He studies how{' '}
      <WikiLink href={pathWithBasePath('/wiki/AI_and_Networks/')} title="AI and networks">network bandwidth</WikiLink> and{' '}
      <WikiLink href={pathWithBasePath('/wiki/Data_Centric_Machine_Learning/')} title="Data-centric machine learning">training data</WikiLink> shape what AI models learn.
    </>
  ),
  zh: (
    <>
      <span><strong>乔鑫宝</strong>是香港中文大学信息工程系博士生。</span>他研究
      <WikiLink href={pathWithBasePath('/wiki/AI_and_Networks_zh/')} title="AI 与网络">网络带宽</WikiLink>和
      <WikiLink href={pathWithBasePath('/wiki/Data_Centric_Machine_Learning_zh/')} title="以数据为中心的机器学习">训练数据</WikiLink>如何影响模型学习。
    </>
  )
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { type: 'website', url: '/', siteName: 'Xinbaopedia', title, description },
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
