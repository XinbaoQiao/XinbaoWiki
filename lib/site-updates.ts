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
const dwbFirstPage = {
  slug: 'Decentralized_Free_Support_Wasserstein_Barycenter',
  title: 'Decentralized Free-Support Wasserstein Barycenter',
  image: '/papers/dwb-iclr-2027/camera-ready-first-page.webp',
  width: 1200,
  height: 1553,
  pdf: 'https://arxiv.org/pdf/2612.35021',
  pdfKind: 'arxiv-preprint'
} satisfies AcceptedPaper;

const eviconFirstPage = {
  slug: 'EviCon',
  title: 'EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems',
  image: '/papers/evicon-iclr-2027/first-page.webp',
  width: 1200,
  height: 1553,
  pageKind: 'first-page'
} satisfies AcceptedPaper;

const siteUpdateEvents: readonly SiteUpdateEvent[] = [
  // Same decision batch. Only the barycenter paper has a public preprint.
  {
    dateTime: '2026-12-17',
    en: {
      headline: 'Two papers accepted at ICLR 2027',
      detail: 'Nodes can compute a Wasserstein barycenter without a fixed grid by sharing information with neighbors. EviCon measures how often peer advice corrects or misleads language models.',
      href: '/wiki/Publications/',
      title: '“Decentralized Free-Support Wasserstein Barycenter” and “EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems” accepted at ICLR 2027',
      papers: [dwbFirstPage, eviconFirstPage]
    },
    zh: {
      headline: '两篇论文获 ICLR 2027 录用',
      detail: '节点只需与邻居通信，就能在不预设网格的情况下共同求解 Wasserstein 重心。另一项研究用 EviCon 分别衡量同伴建议帮助语言模型纠错和引入新错误的频率。',
      href: '/wiki/Publications_zh/',
      title: '《Decentralized Free-Support Wasserstein Barycenter》和《EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems》获 ICLR 2027 录用',
      papers: [dwbFirstPage, eviconFirstPage]
    }
  },
  {
    dateTime: '2026-10',
    en: {
      href: '/wiki/Xinbao_Qiao/#section-academic-service',
      title: 'Recognized as a NeurIPS 2026 Top Reviewer'
    },
    zh: {
      href: '/wiki/Qiao_Xinbao_zh/#section-%E5%AD%A6%E6%9C%AF%E6%9C%8D%E5%8A%A1',
      title: '获 NeurIPS 2026 Top Reviewer 荣誉'
    }
  },
  paperAcceptance({
    dateTime: '2026-09',
    href: {
      en: '/wiki/Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models/',
      zh: '/wiki/Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh/'
    },
    papers: [{
      slug: 'Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models',
      title: 'Illusory Pattern Perception Drives Spurious Inference in Large Language Models',
      image: '/papers/illusory-pattern/camera-ready-first-page.webp',
      width: 1200,
      height: 1553,
      // Author-confirmed Camera-Ready version, 2026-10-19.
      pdf: 'https://arxiv.org/pdf/2610.07791'
    }],
    venue: 'NeurIPS 2026'
  }),
  {
    dateTime: '2026-08-01',
    en: {
      detail: 'Xinbao Qiao joined the Department of Information Engineering under the supervision of Angela Yingjun Zhang.',
      href: '/wiki/The_Chinese_University_of_Hong_Kong/',
      title: 'Started PhD studies at CUHK'
    },
    zh: {
      detail: '乔鑫宝进入信息工程系，师从张颖珺。',
      href: '/wiki/The_Chinese_University_of_Hong_Kong_zh/',
      title: '开始在香港中文大学攻读博士学位'
    }
  },
  paperAcceptance({
    dateTime: '2026-04',
    href: {
      en: '/wiki/When_Sample_Selection_Bias_Precipitates_Model_Collapse/',
      zh: '/wiki/When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh/'
    },
    papers: [{
      slug: 'When_Sample_Selection_Bias_Precipitates_Model_Collapse',
      title: 'When Sample Selection Bias Precipitates Model Collapse',
      image: '/papers/model-collapse/camera-ready-first-page.webp',
      width: 1200,
      height: 1553,
      pdf: 'https://raw.githubusercontent.com/mlresearch/v306/main/assets/qiao26c/qiao26c.pdf'
    }],
    venue: 'ICML 2026'
  }),
  {
    dateTime: '2025-12',
    en: { href: '/wiki/Zhejiang_University/', title: 'Earned an M.Eng. in Artificial Intelligence at Zhejiang University' },
    zh: { href: '/wiki/Zhejiang_University_zh/', title: '获浙江大学人工智能专业工学硕士学位' }
  },
  paperAcceptance({
    dateTime: '2025-11',
    href: {
      en: '/wiki/Soft_Weighted_Machine_Unlearning/',
      zh: '/wiki/Soft_Weighted_Machine_Unlearning_zh/'
    },
    papers: [{
      slug: 'Soft_Weighted_Machine_Unlearning',
      title: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness',
      image: '/papers/soft-weighted/camera-ready-first-page.webp',
      width: 1200,
      height: 1553,
      pdf: 'https://arxiv.org/pdf/2505.18783'
    }],
    venue: 'AAAI 2026'
  }),
  {
    dateTime: '2025-06',
    en: { detail: 'Xinbao Qiao spent six months at NUS (Chongqing) Research Institute studying synthetic data selection and the reliability of language model judgments.', href: '/wiki/NUSRI_CQ/', title: 'Started full-time research internship' },
    zh: { detail: '乔鑫宝在新加坡国立大学重庆研究院实习六个月，研究合成数据筛选和语言模型判断的可靠性。', href: '/wiki/NUSRI_CQ_zh/', title: '开始全职研究实习' }
  },
  paperAcceptance({
    dateTime: '2025-01',
    href: { en: '/wiki/Publications/', zh: '/wiki/Publications_zh/' },
    papers: [
      {
        slug: 'Hessian_Free_Online_Certified_Unlearning',
        title: 'Hessian-Free Online Certified Unlearning',
        image: '/papers/hessian-free/camera-ready-first-page.webp',
        width: 1200,
        height: 1553,
        pdf: 'https://proceedings.iclr.cc/paper_files/paper/2025/file/50ee6db59fca8643dc625829d4a0eab9-Paper-Conference.pdf'
      },
      {
        slug: 'DynFrs',
        title: 'DynFrs: An Efficient Framework for Machine Unlearning in Random Forest',
        image: '/papers/dynfrs/camera-ready-first-page.webp',
        width: 1200,
        height: 1553,
        pdf: 'https://proceedings.iclr.cc/paper_files/paper/2025/file/1caf09c9f4e6b0150b06a07e77f2710c-Paper-Conference.pdf'
      }
    ],
    venue: 'ICLR 2025'
  }),
  {
    dateTime: '2022-09',
    en: { href: '/wiki/Education/', title: 'Began master’s studies in Artificial Intelligence at Zhejiang University' },
    zh: { href: '/wiki/Education_zh/', title: '进入浙江大学攻读人工智能专业硕士学位' }
  },
  {
    dateTime: '2022-07',
    en: { href: '/wiki/Shandong_University/', title: 'Earned a B.Eng. in Communication Engineering at Shandong University' },
    zh: { href: '/wiki/Shandong_University_zh/', title: '获山东大学通信工程专业工学学士学位' }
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
