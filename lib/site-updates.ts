import type { SiteLanguage } from '@/lib/site-navigation';

export type SiteUpdate = {
  date: string;
  dateTime: string;
  detail?: string;
  headline?: string;
  href: string;
  title: string;
  papers?: readonly AcceptedPaper[];
  acceptanceLinks?: readonly AcceptedPaperLink[];
};

export type AcceptedPaperLink = { slug: string; title: string };

export type AcceptedPaper = AcceptedPaperLink & {
  image: string;
  width: number;
  height: number;
  pdf?: string;
  // A preprint download and the approved first-page image can be different versions.
  pdfKind?: 'arxiv-preprint';
  // An approved first-page snapshot may be shared without declaring it camera-ready.
  pageKind?: 'first-page';
};

type LocalizedUpdate = Omit<SiteUpdate, 'date' | 'dateTime'>;

type SiteUpdateEvent = {
  dateTime: string;
  en: LocalizedUpdate;
  zh: LocalizedUpdate;
};

type PaperAcceptance = {
  dateTime: string;
  href: Record<SiteLanguage, string>;
  papers: readonly AcceptedPaper[];
  venue: string;
};

function joinEnglishTitles(titles: readonly string[]) {
  const quoted = titles.map((title) => `“${title}”`);
  if (quoted.length === 1) return quoted[0];
  return `${quoted.slice(0, -1).join(', ')} and ${quoted.at(-1)}`;
}

function joinChineseTitles(titles: readonly string[]) {
  const quoted = titles.map((title) => `《${title}》`);
  if (quoted.length === 1) return quoted[0];
  return `${quoted.slice(0, -1).join('、')}和${quoted.at(-1)}`;
}

function paperAcceptance({ dateTime, href, papers, venue }: PaperAcceptance): SiteUpdateEvent {
  if (!papers.length || papers.some((paper) => !paper.title.trim() || !paper.image || !paper.pdf)) {
    throw new Error(`Paper acceptance at ${venue} must list every paper's full title.`);
  }
  const titles = papers.map((paper) => paper.title);
  return {
    dateTime,
    en: {
      detail: papers.length === 1 ? `Accepted paper at ${venue}.` : `${papers.length} papers accepted at ${venue}.`,
      headline: papers.length > 1 ? `${papers.length} papers accepted at ${venue}` : undefined,
      href: href.en,
      title: `${joinEnglishTitles(titles)} accepted at ${venue}`,
      papers
    },
    zh: {
      detail: papers.length === 1 ? `${venue} 录用论文。` : `${venue} 录用的 ${papers.length} 篇论文。`,
      headline: papers.length > 1 ? `${papers.length} 篇论文获 ${venue} 录用` : undefined,
      href: href.zh,
      title: `${joinChineseTitles(titles)}获 ${venue} 录用`,
      papers
    }
  };
}

// Canonical ordered event data for both the homepage Updates disclosure and
// the readable Latest updates page linked under Contribute.
// TEMPLATE: replace these sample events with your own news. Newest first.
const siteUpdateEvents: readonly SiteUpdateEvent[] = [
  paperAcceptance({
    dateTime: '2026-09',
    href: { en: '/wiki/Example_Paper/', zh: '/wiki/Example_Paper_zh/' },
    papers: [{
      slug: 'Example_Paper',
      title: 'An Example Paper Title for Your Template',
      image: '/papers/example-paper/first-page.svg',
      width: 1400,
      height: 1812,
      pdf: '/papers/example-paper/example-paper.pdf'
    }],
    venue: 'Example Conference 2026'
  }),
  {
    dateTime: '2026-08-01',
    en: {
      detail: 'Sample event: started a new position at Example University.',
      href: '/wiki/Example_University/',
      title: 'Started a new position'
    },
    zh: {
      detail: '示例动态：在示例大学开始新的阶段。',
      href: '/wiki/Example_University_zh/',
      title: '开始新的阶段'
    }
  },
  {
    dateTime: '2025-06',
    en: { detail: 'Sample event: joined Example Lab as a research intern.', href: '/wiki/Example_Lab/', title: 'Joined Example Lab' },
    zh: { detail: '示例动态：加入示例实验室开展研究实习。', href: '/wiki/Example_Lab_zh/', title: '加入示例实验室' }
  }
];

const englishShortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

function updateMonthLabel(dateTime: string, language: SiteLanguage): string {
  const [year, month] = dateTime.split('-');
  const monthNumber = Number(month);
  const englishMonth = englishShortMonths[monthNumber - 1];
  if (!englishMonth) throw new Error('A site update requires a valid year and month: ' + dateTime);
  return language === 'zh' ? `${year}年${monthNumber}月` : `${englishMonth} ${year}`;
}

function updatesFor(language: SiteLanguage): SiteUpdate[] {
  return siteUpdateEvents.map(({ dateTime, ...event }) => ({
    date: updateMonthLabel(dateTime, language),
    dateTime,
    ...event[language]
  }));
}

export const siteUpdates: Record<SiteLanguage, SiteUpdate[]> = {
  en: updatesFor('en'),
  zh: updatesFor('zh')
};

function staticHomepageUpdatesAsOfFromEvents(): string {
  let latest = '';
  for (const event of siteUpdateEvents) {
    if (event.dateTime > latest) latest = event.dateTime;
  }
  const [year, month, day] = latest.split('-').map(Number);
  if (!year || !month) return '2026-01-01T00:00:00+09:00';
  const inclusiveDay = day || new Date(Date.UTC(year, month, 0)).getUTCDate();
  return `${year}-${String(month).padStart(2, '0')}-${String(inclusiveDay).padStart(2, '0')}T00:00:00+09:00`;
}

/** Stable SSR stamp for the homepage updates list. The portal still refreshes to "now" after hydration. */
export function staticHomepageUpdatesAsOf(): string {
  return staticHomepageUpdatesAsOfFromEvents();
}

// Keep the full archive above. Month-only events describe a whole month, so
// they remain recent until that month lies entirely outside the four-year window.
export function getRecentSiteUpdates(language: SiteLanguage, asOf = new Date()): SiteUpdate[] {
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(asOf);
  const [year, month, day] = today.split('-').map(Number);
  const cutoffYear = year - 4;
  const cutoffDay = Math.min(day, new Date(Date.UTC(cutoffYear, month, 0)).getUTCDate());
  const cutoff = Date.UTC(cutoffYear, month - 1, cutoffDay);
  const endOfToday = Date.UTC(year, month - 1, day);

  return siteUpdates[language].filter((item) => {
    const [eventYear, eventMonth, eventDay] = item.dateTime.split('-').map(Number);
    const start = Date.UTC(eventYear, eventMonth - 1, eventDay || 1);
    const end = eventDay ? start : Date.UTC(eventYear, eventMonth, 0);
    return end >= cutoff && start <= endOfToday;
  });
}
