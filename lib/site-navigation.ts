export type SiteLanguage = 'en' | 'zh';
export type LocalizedText = Record<SiteLanguage, string>;

export type CuratedLinkGroup = {
  label: LocalizedText;
  links: Record<SiteLanguage, string[]>;
};

export type CuratedDirectorySection = {
  title: LocalizedText;
  groups: CuratedLinkGroup[];
};

export const languageEntries = [
  { label: 'English', slug: 'Xinbao_Qiao', detail: 'Academic biography and research overview' },
  { label: '中文', slug: 'Qiao_Xinbao_zh', detail: '个人学术条目与研究概览' }
] as const;

export const directorySections: CuratedDirectorySection[] = [
  {
    title: { en: 'Research', zh: '研究' },
    groups: [
      {
        label: { en: 'Research areas', zh: '研究方向' },
        links: {
          en: ['AI_and_Networks', 'Data_Centric_Machine_Learning', 'Trustworthy_AI'],
          zh: ['AI_and_Networks_zh', 'Data_Centric_Machine_Learning_zh', 'Trustworthy_AI_zh']
        }
      },
      {
        label: { en: 'AI and Networks', zh: 'AI 与网络' },
        links: {
          en: ['Distributed_Learning', 'Distributed_Wasserstein_Barycenter'],
          zh: ['Distributed_Learning_zh', 'Distributed_Wasserstein_Barycenter_zh']
        }
      },
      {
        label: { en: 'Data-Centric Machine Learning', zh: '以数据为中心的机器学习' },
        links: {
          en: ['Collaborative_Evaluation', 'Synthetic_Data_and_Model_Collapse', 'Data_Selection', 'Machine_Unlearning'],
          zh: ['Collaborative_Evaluation_zh', 'Synthetic_Data_and_Model_Collapse_zh', 'Data_Selection_zh', 'Machine_Unlearning_zh']
        }
      },
      {
        label: { en: 'Trustworthy AI', zh: '可信 AI' },
        links: {
          en: ['LLM_Reliability', 'Fairness_and_Robustness', 'Interpretability'],
          zh: ['LLM_Reliability_zh', 'Fairness_and_Robustness_zh', 'Interpretability_zh']
        }
      }
    ]
  },
  {
    title: { en: 'Publications and projects', zh: '论文与项目' },
    groups: [
      {
        label: { en: 'Indexes', zh: '索引' },
        links: {
          en: ['Publications', 'Projects', 'index'],
          zh: ['Publications_zh', 'Projects_zh', 'index_zh']
        }
      },
      {
        label: { en: 'Selected publications', zh: '代表论文' },
        links: {
          en: [
            'Decentralized_Free_Support_Wasserstein_Barycenter',
            'EviCon',
            'Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models',
            'Hessian_Free_Online_Certified_Unlearning',
            'Soft_Weighted_Machine_Unlearning',
            'When_Sample_Selection_Bias_Precipitates_Model_Collapse',
            'DynFrs'
          ],
          zh: [
            'Decentralized_Free_Support_Wasserstein_Barycenter_zh',
            'EviCon_zh',
            'Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh',
            'Hessian_Free_Online_Certified_Unlearning_zh',
            'Soft_Weighted_Machine_Unlearning_zh',
            'When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh',
            'DynFrs_zh'
          ]
        }
      }
    ]
  },
  {
    title: { en: 'Affiliations', zh: '学术经历与关系' },
    groups: [
      {
        label: { en: 'Profile', zh: '个人资料' },
        links: {
          en: ['CV', 'Education', 'Experience', 'Skills'],
          zh: ['CV_zh', 'Education_zh', 'Experience_zh', 'Skills_zh']
        }
      },
      {
        label: { en: 'Institutions', zh: '机构' },
        links: {
          en: ['The_Chinese_University_of_Hong_Kong', 'Zhejiang_University', 'Shandong_University', 'NUSRI_CQ'],
          zh: ['The_Chinese_University_of_Hong_Kong_zh', 'Zhejiang_University_zh', 'Shandong_University_zh', 'NUSRI_CQ_zh']
        }
      },
      {
        label: { en: 'Academic network', zh: '学术网络' },
        links: {
          en: ['Angela_Yingjun_Zhang', 'Meng_Zhang'],
          zh: ['Angela_Yingjun_Zhang_zh', 'Meng_Zhang_zh']
        }
      }
    ]
  }
];

export const sidebarSections = [
  {
    key: 'navigation',
    label: { en: 'Navigation', zh: '导航' },
    links: ['Xinbao_Qiao', 'Research', 'Publications', 'CV']
  },
  {
    key: 'researchAreas',
    label: { en: 'Research areas', zh: '研究方向' },
    links: ['AI_and_Networks', 'Data_Centric_Machine_Learning', 'Trustworthy_AI']
  },
  {
    key: 'education',
    label: { en: 'Education', zh: '教育经历' },
    links: ['The_Chinese_University_of_Hong_Kong', 'Zhejiang_University', 'Shandong_University']
  },
  {
    key: 'experience',
    label: { en: 'Experience', zh: '研究经历' },
    links: ['NUSRI_CQ']
  }
] as const;

export const navigationLabels: Record<string, LocalizedText> = {
  Xinbao_Qiao: { en: 'Profile', zh: '简介' },
  Research: { en: 'Research', zh: '研究' },
  Projects: { en: 'Projects', zh: '研究项目' },
  index: { en: 'Site index', zh: '全站索引' },
  Publications: { en: 'Publications', zh: '论文' },
  CV: { en: 'CV', zh: '简历' },
  AI_and_Networks: { en: 'AI and Networks', zh: 'AI 与网络' },
  Machine_Unlearning: { en: 'Machine Unlearning', zh: '机器遗忘' },
  Synthetic_Data_and_Model_Collapse: { en: 'Synthetic Data', zh: '合成数据' },
  Data_Centric_Machine_Learning: { en: 'Data-Centric ML', zh: '以数据为中心的机器学习' },
  Trustworthy_AI: { en: 'Trustworthy AI', zh: '可信 AI' },
  The_Chinese_University_of_Hong_Kong: { en: 'CUHK', zh: '香港中文大学' },
  NUSRI_CQ: { en: 'NUSRI-CQ', zh: 'NUSRI-CQ' },
  Zhejiang_University: { en: 'ZJU', zh: '浙江大学' },
  Shandong_University: { en: 'SDU', zh: '山东大学' }
};
