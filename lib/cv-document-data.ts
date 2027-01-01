/** Structured CV content aligned with public/files/XinbaoQiao_CV.pdf / CV.tex. */
export type CvLanguage = 'en' | 'zh';

export type CvLink = { href: string; label: string };

export type CvEducation = {
  school: string;
  detail: string;
  when: string;
};

export type CvPaperBullet = { label: string; text: string };

export type CvExperience = {
  title: string;
  when: string;
  brief: string;
  papers: CvPaperBullet[];
};

export type CvService = {
  icon: 'github' | 'home' | 'scholar';
  href?: string;
  title: string;
  detail: string;
  titleHref?: string;
};

export type CvPublication = {
  slug?: string;
  number: number;
  titleParts: Array<{ text: string; emph?: boolean }>;
  authors: string;
  summary: string;
  venue: string;
  location?: { place: string; country: string };
  links: CvLink[];
};

export type CvDocumentModel = {
  name: string;
  profile: string;
  researchAreas: Array<{ slug: string; label: string; focus: string }>;
  pdfLabel: string;
  pdfHref: string;
  contact: CvLink[];
  sections: {
    education: string;
    experience: string;
    service: string;
    publications: string;
  };
  education: CvEducation[];
  experience: CvExperience[];
  service: CvService[];
  authorshipNote: string;
  publications: CvPublication[];
};

const en: CvDocumentModel = {
  name: 'Xinbao Qiao',
  profile: 'Xinbao Qiao is a PhD student in Information Engineering at The Chinese University of Hong Kong. His research examines how data and communication shape what AI systems learn and how reliably they make decisions.',
  researchAreas: [
    { slug: 'AI_and_Networks', label: 'AI and Networks', focus: 'Using AI to optimize networks and designing networks for efficient distributed training and inference.' },
    { slug: 'Data_Centric_Machine_Learning', label: 'Data-Centric ML', focus: 'Studying how data acquisition, use and deletion affect what models learn and retain.' },
    { slug: 'Trustworthy_AI', label: 'Trustworthy AI', focus: 'Assessing the reliability of AI systems, explaining their decisions and controlling their behavior.' }
  ],
  pdfLabel: 'résumé',
  pdfHref: '/files/XinbaoQiao_CV.pdf',
  contact: [
    { href: 'tel:+85270141618', label: '+852-70141618' },
    { href: 'mailto:xinbaoqiao@link.cuhk.edu.hk', label: 'xinbaoqiao@link.cuhk.edu.hk' },
    { href: 'https://xinbaopedia.top/', label: 'xinbaopedia.top' },
    { href: 'https://github.com/XinbaoQiao', label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/xinbaoqiao/', label: 'LinkedIn' },
    { href: 'https://scholar.google.com/citations?view_op=search_authors&mauthors=Xinbao+Qiao', label: 'Scholar' }
  ],
  sections: {
    education: 'Education',
    experience: 'Experience',
    service: 'Open-Source Contributions and Academic Service',
    publications: 'Selected Publications'
  },
  education: [
    {
      school: 'The Chinese University of Hong Kong',
      detail: 'PhD student in Information Engineering. Advisor: Angela Yingjun Zhang.',
      when: 'Aug 2026 – present'
    },
    {
      school: 'Zhejiang University',
      detail: 'M.Eng. in Artificial Intelligence. Advisor: Meng Zhang. Class rank 3/25.',
      when: 'Sep 2022 – Dec 2025'
    },
    {
      school: 'Shandong University',
      detail: 'B.Eng. in Communication Engineering.',
      when: 'Sep 2018 – Jul 2022'
    }
  ],
  experience: [
    {
      title: 'Doctoral Research at The Chinese University of Hong Kong',
      when: 'Hong Kong, Aug 2026 – present',
      brief: 'Develops optimal transport methods for learning across sites without pooling their data.',
      papers: [
        { label: 'Paper #1', text: 'Analyzed how communication rounds affect consensus and stationarity in barycenter estimation.' },
        { label: 'Paper #8', text: 'Developed DeCenter to capture variation within each class using multiple prototypes.' }
      ]
    },
    {
      title: 'Full-Time Research Internship at NUS (Chongqing) Research Institute',
      when: 'Chongqing, Jun – Dec 2025',
      brief: 'Studied why synthetic data can lose diversity over generations and when language models infer false patterns.',
      papers: [
        { label: 'Paper #4', text: 'Analyzed how bias in the reference data can reduce sample diversity over successive rounds of filtering.' },
        { label: 'Paper #3', text: 'Compared human and model judgments across three tasks adapted from cognitive psychology.' }
      ]
    },
    {
      title: 'Master’s Research at Zhejiang University',
      when: 'Zhejiang, Mar 2023 – Dec 2025',
      brief: 'Developed machine unlearning methods to reduce or remove the influence of training data on model predictions.',
      papers: [
        { label: 'Paper #5', text: 'Quantified how individual examples affect predictive utility, fairness and adversarial robustness.' },
        { label: 'Paper #6', text: 'Analyzed approximation errors in trajectory-based corrections for certified data removal.' },
        { label: 'Paper #7', text: 'Studied the trade-off between deletion and prediction latency in dynamic random forests.' }
      ]
    }
  ],
  service: [
    { icon: 'github', href: 'https://github.com/XinbaoQiao', title: 'Research code releases', detail: 'software for distributed optimization, machine unlearning and synthetic data selection.' },
    { icon: 'home', href: 'https://xinbaopedia.top/', title: 'Xinbaopedia', detail: 'academic website with research articles, publications and open-source projects.' },
    { icon: 'scholar', title: 'Academic service, 2026', detail: 'reviewer for ICML, NeurIPS, and AAAI. Recognized as a Top Reviewer at NeurIPS 2026.' },
    { icon: 'scholar', title: 'Academic service, 2025', detail: 'reviewer for NeurIPS, ICLR, AAAI, and IEEE TNNLS.' }
  ],
  authorshipNote: 'Asterisks (*) denote co-first authorship; daggers (†) denote corresponding authors.',
  publications: [
    {
      number: 1,
      slug: 'Decentralized_Free_Support_Wasserstein_Barycenter',
      titleParts: [
        { text: 'Decentralized ' }, { text: 'Free-Support Wasserstein Barycenter', emph: true }
      ],
      authors: 'Xinbao Qiao, Bokai Hou, Peihua Mai†, Wenqian Li, Wenjing Yan†, Ying-Jun Angela Zhang',
      summary: 'Shows that movable support points preserved finer detail with less communication than the fixed grids tested.',
      venue: 'ICLR 2027',
      location: { place: 'San Francisco, CA', country: 'United States' },
      links: [
        { href: 'https://openreview.net/forum?id=F6JfzMBdJT', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2612.35021', label: 'arXiv' },
        { href: 'https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 2,
      slug: 'EviCon',
      titleParts: [
        { text: 'EviCon', emph: true },
        { text: ': How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems' }
      ],
      authors: 'Xin Liu, Hao Zheng, Peihua Mai, Xinbao Qiao, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren',
      summary: 'Shows how checking peer answers and evidence separately helps models accept corrections and resist errors.',
      venue: 'ICLR 2027',
      location: { place: 'San Francisco, CA', country: 'United States' },
      links: [{ href: 'https://openreview.net/forum?id=hPMK4TNqK6', label: 'OpenReview' }]
    },
    {
      number: 3,
      slug: 'Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models',
      titleParts: [
        { text: 'Illusory Pattern Perception', emph: true }, { text: ' Drives Spurious Inference in Large Language Models' }
      ],
      authors: 'Peihua Mai*, Zhuoyan Shao*, Xinbao Qiao*, Meng Zhang, Xinyue Zhou†, Yan Pang†',
      summary: 'Finds that language models were often more prone than humans to seeing false patterns across three tasks.',
      venue: 'NeurIPS 2026',
      location: { place: 'Sydney (main site)', country: 'Australia' },
      links: [
        { href: 'https://openreview.net/forum?id=VLcmdFfRQc', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2610.07791', label: 'arXiv' },
        { href: 'https://github.com/NusIoraPrivacy/illusory', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 4,
      slug: 'When_Sample_Selection_Bias_Precipitates_Model_Collapse',
      titleParts: [
        { text: 'When ' }, { text: 'Sample Selection Bias', emph: true }, { text: ' Precipitates ' }, { text: 'Model Collapse', emph: true }
      ],
      authors: 'Xinbao Qiao†, Xianglong Du, Wei Liu, Jingqi Zhang, Peihua Mai, Meng Zhang†, Yan Pang†',
      summary: 'Shows how biased filtering can accelerate model collapse and how shared references limit diversity loss.',
      venue: 'ICML 2026',
      location: { place: 'Seoul', country: 'South Korea' },
      links: [
        { href: 'https://openreview.net/forum?id=FFXvnzM254', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2606.13732', label: 'arXiv' },
        { href: 'https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 5,
      slug: 'Soft_Weighted_Machine_Unlearning',
      titleParts: [
        { text: 'Beyond Binary Erasure: ' }, { text: 'Soft-Weighted Unlearning', emph: true }, { text: ' for Fairness and Robustness' }
      ],
      authors: 'Xinbao Qiao, Ningning Ding, Yushi Cheng, Meng Zhang†',
      summary: 'Reweights training examples to improve fairness or adversarial robustness while limiting estimated utility loss.',
      venue: 'AAAI 2026',
      location: { place: 'Singapore EXPO', country: 'Singapore' },
      links: [
        { href: 'https://openreview.net/forum?id=bCPJ6Jiqv7', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2505.18783', label: 'arXiv' },
        { href: 'https://ojs.aaai.org/index.php/AAAI/article/view/39681', label: 'Publisher' }
      ]
    },
    {
      number: 6,
      slug: 'Hessian_Free_Online_Certified_Unlearning',
      titleParts: [
        { text: 'Hessian-Free', emph: true }, { text: ' Online Certified Unlearning' }
      ],
      authors: 'Xinbao Qiao, Meng Zhang†, Ming Tang, Ermin Wei',
      summary: 'Reduces the cost of certified deletion requests by precomputing a correction for each training record.',
      venue: 'ICLR 2025',
      location: { place: 'Singapore EXPO', country: 'Singapore' },
      links: [
        { href: 'https://openreview.net/forum?id=C3TrHWanh5', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2404.01712', label: 'arXiv' },
        { href: 'https://github.com/XinbaoQiao/Hessian-Free-Certified-Unlearning', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 7,
      slug: 'DynFrs',
      titleParts: [
        { text: 'DynFrs', emph: true }, { text: ': An Efficient Framework for Machine Unlearning in Random Forest' }
      ],
      authors: 'Shurong Wang, Zhuoyang Shen, Xinbao Qiao, Tongning Zhang, Meng Zhang†',
      summary: 'Speeds up exact unlearning in random forests by grouping deletions that affect the same branch.',
      venue: 'ICLR 2025',
      location: { place: 'Singapore EXPO', country: 'Singapore' },
      links: [
        { href: 'https://openreview.net/forum?id=nsCOeCLR8e', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2410.01588', label: 'arXiv' },
        { href: 'https://github.com/shurongwang/DynFrs', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 8,
      titleParts: [
        { text: 'DeCenter', emph: true }, { text: ': Decentralized Learning as Optimal Transport for Barycentric Multi-Prototype Classification' }
      ],
      authors: 'Xinbao Qiao, Wenjing Yan†, Ying-Jun Angela Zhang',
      summary: 'Uses multiple prototypes to capture variation within each class as nodes communicate only with neighbors.',
      venue: 'Under review.',
      links: []
    }
  ]
};

const zh: CvDocumentModel = {
  name: '乔鑫宝',
  profile: '乔鑫宝是香港中文大学信息工程系博士生。他的研究关注数据与通信如何影响 AI 系统的学习效果和决策可靠性。',
  researchAreas: [
    { slug: 'AI_and_Networks', label: 'AI 与网络', focus: '研究如何用 AI 优化网络性能，以及如何设计支持分布式训练与推理的网络。' },
    { slug: 'Data_Centric_Machine_Learning', label: '以数据为中心的机器学习', focus: '研究数据的获取、使用与删除如何影响模型学到和保留的知识。' },
    { slug: 'Trustworthy_AI', label: '可信 AI', focus: '研究如何评估 AI 系统的可靠性、解释其决策依据并调控其行为。' }
  ],
  pdfLabel: 'résumé',
  pdfHref: '/files/XinbaoQiao_CV.pdf',
  contact: [
    { href: 'tel:+85270141618', label: '+852-70141618' },
    { href: 'mailto:xinbaoqiao@link.cuhk.edu.hk', label: 'xinbaoqiao@link.cuhk.edu.hk' },
    { href: 'https://xinbaopedia.top/', label: 'xinbaopedia.top' },
    { href: 'https://github.com/XinbaoQiao', label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/xinbaoqiao/', label: 'LinkedIn' },
    { href: 'https://scholar.google.com/citations?view_op=search_authors&mauthors=Xinbao+Qiao', label: 'Scholar' }
  ],
  sections: {
    education: '教育经历',
    experience: '研究经历',
    service: '开源贡献与学术服务',
    publications: '精选论文'
  },
  education: [
    {
      school: '香港中文大学',
      detail: '信息工程博士生。导师：张颖珺。',
      when: '2026 年 8 月至今'
    },
    {
      school: '浙江大学',
      detail: '人工智能工学硕士。导师：张萌。专业排名 3/25。',
      when: '2022 年 9 月至 2025 年 12 月'
    },
    {
      school: '山东大学',
      detail: '通信工程工学学士。',
      when: '2018 年 9 月至 2022 年 7 月'
    }
  ],
  experience: [
    {
      title: '香港中文大学博士研究',
      when: '香港，2026 年 8 月至今',
      brief: '研究如何利用最优传输开展跨站点协同学习，同时将原始数据保留在本地。',
      papers: [
        { label: 'Paper #1', text: '分析去中心化重心估计中通信轮数对节点一致性及驻点保证的影响。' },
        { label: 'Paper #8', text: '将去中心化分类建模为最优传输问题，学习刻画类内差异的多个原型。' }
      ]
    },
    {
      title: '新加坡国立大学重庆研究院全职科研实习',
      when: '重庆，2025 年 6 月至 12 月',
      brief: '研究合成数据为何会在多轮训练中逐渐失去多样性，以及语言模型何时会推断出虚假关联。',
      papers: [
        { label: 'Paper #4', text: '分析参考数据的偏差如何在多轮筛选中削弱合成样本的多样性。' },
        { label: 'Paper #3', text: '改编三项认知心理学实验，比较人类与语言模型的错误推断。' }
      ]
    },
    {
      title: '浙江大学硕士研究',
      when: '浙江，2023 年 3 月至 2025 年 12 月',
      brief: '研究如何通过机器遗忘减弱或消除训练数据对模型预测的影响。',
      papers: [
        { label: 'Paper #5', text: '估计单条样本对预测效用、公平性和对抗鲁棒性的影响。' },
        { label: 'Paper #6', text: '分析连续删除请求下基于训练轨迹的参数修正误差及认证条件。' },
        { label: 'Paper #7', text: '分析动态随机森林中删除延迟与预测延迟之间的权衡。' }
      ]
    }
  ],
  service: [
    { icon: 'github', href: 'https://github.com/XinbaoQiao', title: '研究代码发布', detail: '公开分布式优化、机器遗忘与合成数据筛选方法的实现。' },
    { icon: 'home', href: 'https://xinbaopedia.top/', title: 'Xinbaopedia', detail: '个人学术网站，收录研究专题、论文与开源项目。' },
    { icon: 'scholar', title: '学术审稿，2026 年', detail: '担任 ICML、NeurIPS 和 AAAI 审稿人。获 NeurIPS 2026 Top Reviewer 荣誉。' },
    { icon: 'scholar', title: '学术审稿，2025 年', detail: '担任 NeurIPS、ICLR、AAAI 和 IEEE TNNLS 审稿人。' }
  ],
  authorshipNote: '星号（*）表示共同第一作者；剑号（†）表示通讯作者。',
  publications: [
    {
      number: 1,
      slug: 'Decentralized_Free_Support_Wasserstein_Barycenter',
      titleParts: [
        { text: 'Decentralized ' }, { text: 'Free-Support Wasserstein Barycenter', emph: true }
      ],
      authors: '乔鑫宝、侯博凯、麦佩华†、李文倩、闫文静†、张颖珺',
      summary: '实验表明，与固定网格方法相比，移动支撑点能以更少的通信量保留更多几何细节。',
      venue: 'ICLR 2027',
      location: { place: '加州旧金山', country: '美国' },
      links: [
        { href: 'https://openreview.net/forum?id=F6JfzMBdJT', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2612.35021', label: 'arXiv' },
        { href: 'https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 2,
      slug: 'EviCon',
      titleParts: [
        { text: 'EviCon', emph: true },
        { text: ': How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems' }
      ],
      authors: 'Xin Liu、Hao Zheng、麦佩华、乔鑫宝、Tianqi Shan、Fei Ma、Li Liu、Wenqi Ren',
      summary: '分开核查同伴的答案和证据，帮助受测模型抵御误导，同时采纳正确的建议。',
      venue: 'ICLR 2027',
      location: { place: '加州旧金山', country: '美国' },
      links: [{ href: 'https://openreview.net/forum?id=hPMK4TNqK6', label: 'OpenReview' }]
    },
    {
      number: 3,
      slug: 'Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models',
      titleParts: [
        { text: 'Illusory Pattern Perception', emph: true }, { text: ' Drives Spurious Inference in Large Language Models' }
      ],
      authors: '麦佩华*、邵卓妍*、乔鑫宝*、张萌、周欣悅†、庞严†',
      summary: '在三项心理学任务中，受测语言模型往往比人更容易推断出缺乏证据支持的关联。',
      venue: 'NeurIPS 2026',
      location: { place: '悉尼（主会场）', country: '澳大利亚' },
      links: [
        { href: 'https://openreview.net/forum?id=VLcmdFfRQc', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2610.07791', label: 'arXiv' },
        { href: 'https://github.com/NusIoraPrivacy/illusory', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 4,
      slug: 'When_Sample_Selection_Bias_Precipitates_Model_Collapse',
      titleParts: [
        { text: 'When ' }, { text: 'Sample Selection Bias', emph: true }, { text: ' Precipitates ' }, { text: 'Model Collapse', emph: true }
      ],
      authors: '乔鑫宝†、杜相龙、刘巍、张婧琦、麦佩华、张萌†、庞严†',
      summary: '揭示有偏筛选如何加速模型坍缩，并用跨站点参考分布缓解递归训练中的多样性损失。',
      venue: 'ICML 2026',
      location: { place: '首尔', country: '韩国' },
      links: [
        { href: 'https://openreview.net/forum?id=FFXvnzM254', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2606.13732', label: 'arXiv' },
        { href: 'https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 5,
      slug: 'Soft_Weighted_Machine_Unlearning',
      titleParts: [
        { text: 'Beyond Binary Erasure: ' }, { text: 'Soft-Weighted Unlearning', emph: true }, { text: ' for Fairness and Robustness' }
      ],
      authors: '乔鑫宝、丁宁宁、程雨诗、张萌†',
      summary: '通过调整样本权重改善公平性或对抗鲁棒性，同时限制预估的效用损失。',
      venue: 'AAAI 2026',
      location: { place: '新加坡博览中心', country: '新加坡' },
      links: [
        { href: 'https://openreview.net/forum?id=bCPJ6Jiqv7', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2505.18783', label: 'arXiv' },
        { href: 'https://ojs.aaai.org/index.php/AAAI/article/view/39681', label: 'Publisher' }
      ]
    },
    {
      number: 6,
      slug: 'Hessian_Free_Online_Certified_Unlearning',
      titleParts: [
        { text: 'Hessian-Free', emph: true }, { text: ' Online Certified Unlearning' }
      ],
      authors: '乔鑫宝、张萌†、唐茗、魏尔敏',
      summary: '沿训练轨迹预计算每条记录对模型的影响，降低连续处理认证删除请求的计算开销。',
      venue: 'ICLR 2025',
      location: { place: '新加坡博览中心', country: '新加坡' },
      links: [
        { href: 'https://openreview.net/forum?id=C3TrHWanh5', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2404.01712', label: 'arXiv' },
        { href: 'https://github.com/XinbaoQiao/Hessian-Free-Certified-Unlearning', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 7,
      slug: 'DynFrs',
      titleParts: [
        { text: 'DynFrs', emph: true }, { text: ': An Efficient Framework for Machine Unlearning in Random Forest' }
      ],
      authors: '汪树荣、沈卓洋、乔鑫宝、Tongning Zhang、张萌†',
      summary: '将同一分支上的多次删除合并为一次重建，减少重复计算，加快随机森林的精确遗忘。',
      venue: 'ICLR 2025',
      location: { place: '新加坡博览中心', country: '新加坡' },
      links: [
        { href: 'https://openreview.net/forum?id=nsCOeCLR8e', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2410.01588', label: 'arXiv' },
        { href: 'https://github.com/shurongwang/DynFrs', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 8,
      titleParts: [
        { text: 'DeCenter', emph: true }, { text: ': Decentralized Learning as Optimal Transport for Barycentric Multi-Prototype Classification' }
      ],
      authors: '乔鑫宝、闫文静†、张颖珺',
      summary: '从冻结编码器的特征中学习多个原型，刻画同一类别内部的差异，各节点保留本地数据，仅与邻居通信。',
      venue: '在审。',
      links: []
    }
  ]
};

export function getCvDocument(language: CvLanguage): CvDocumentModel {
  return language === 'zh' ? zh : en;
}
