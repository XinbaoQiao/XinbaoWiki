const GITHUB_BASE = 'https://github.com/your-username/your-wiki';
const labels = {
  en: {
    talk: 'Talk',
    talkTitle: 'Open a GitHub issue to discuss this page',
    source: 'View source',
    sourceTitle: 'View the article source on GitHub',
    history: 'History',
    historyTitle: "View this page's commit history",
    tools: 'Article actions',
    edit: 'Edit'
  },
  zh: {
    talk: '讨论',
    talkTitle: '在 GitHub 上讨论此页面',
    source: '查看源代码',
    sourceTitle: '在 GitHub 上查看本文源码',
    history: '历史',
    historyTitle: '查看此页面的提交历史',
    tools: '条目操作',
    edit: '编辑'
  }
};

export function ArticleTools({ language, slug, fileName }: { language: 'zh' | 'en'; slug: string; fileName: string }) {
  const copy = labels[language];
  const file = encodeURIComponent(fileName);
  const talk = `${GITHUB_BASE}/issues/new?title=${encodeURIComponent(`Talk: ${slug}`)}`;
  return (
    <nav className="wiki-page-tools" aria-label={copy.tools}>
      <a href={talk} target="_blank" rel="noreferrer" title={copy.talkTitle}>{copy.talk}</a>
      <a href={`${GITHUB_BASE}/edit/main/wiki/${file}`} target="_blank" rel="noreferrer">{copy.edit}</a>
      <a href={`${GITHUB_BASE}/blob/main/wiki/${file}`} target="_blank" rel="noreferrer" title={copy.sourceTitle}>{copy.source}</a>
      <a href={`${GITHUB_BASE}/commits/main/wiki/${file}`} target="_blank" rel="noreferrer" title={copy.historyTitle}>{copy.history}</a>
    </nav>
  );
}
