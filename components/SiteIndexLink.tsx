'use client';

import { usePathname } from 'next/navigation';
import { useChineseArchive } from '@/components/useChineseArchive';
import { WikiLink } from '@/components/WikiLink';

function useChinesePage() {
  const path = usePathname() || '';
  return useChineseArchive() || /_zh\/?$/.test(path);
}

export function FooterNote() {
  const chinese = useChinesePage();
  return (
    <p>{chinese
      ? 'Xinbaopedia 是个人学术百科，版式借鉴维基百科，与维基媒体基金会无隶属关系。'
      : 'Xinbaopedia is a personal academic wiki inspired by Wikipedia. It is independent of the Wikimedia Foundation.'}
    </p>
  );
}

export function SiteIndexLink() {
  const chinese = useChinesePage();
  const current = /\/wiki\/index(?:_zh)?\/?$/.test(usePathname() || '');
  return (
    <WikiLink href={chinese ? '/wiki/index_zh/' : '/wiki/index/'} aria-current={current ? 'page' : undefined}>
      {chinese ? '全站索引' : 'Site index'}
    </WikiLink>
  );
}
