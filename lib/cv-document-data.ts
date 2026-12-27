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
  profile: 'Xinbao Qiao is a PhD student in Information Engineering at The Chinese University of Hong Kong. His research aims to make AI reliable at scale and accessible to people and institutions with limited resources.',
  researchAreas: [
    { slug: 'AI_and_Networks', label: 'AI and Networks', focus: 'AI for network optimization and network design for distributed learning and inference' },
    { slug: 'Data_Centric_Machine_Learning', label: 'Data-Centric Machine Learning', focus: 'Acquisition, use and deletion of training data' },
    { slug: 'Trustworthy_AI', label: 'Trustworthy AI', focus: 'Reliability, interpretability and controllability of AI systems' }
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
      brief: 'Studies how devices can learn from distributed data while keeping individual records local.',
      papers: [
        { label: 'Paper #1', text: 'Estimated a shared distribution by exchanging representative points between neighboring sites.' },
        { label: 'Paper #8', text: 'Designed DeCenter to learn multiple prototypes per class using Wasserstein barycenters.' }
      ]
    },
    {
      title: 'Full-Time Research Internship at NUS (Chongqing) Research Institute',
      when: 'Chongqing, Jun – Dec 2025',
      brief: 'Studied bias in synthetic data selection and the reliability of language model judgments.',
      papers: [
        { label: 'Paper #4', text: 'Traced how selection bias compounds across rounds of training on synthetic data.' },
        { label: 'Paper #3', text: 'Compared how the amount of evidence shaped human and model judgments in three experiments.' }
      ]
    },
    {
      title: 'Master’s Research at Zhejiang University',
      when: 'Zhejiang, Mar 2023 – Dec 2025',
      brief: 'Studied how to measure, adjust and remove the influence of individual training examples.',
      papers: [
        { label: 'Paper #5', text: 'Adjusted training weights to improve fairness or robustness while limiting the loss of accuracy.' },
        { label: 'Paper #6', text: 'Used training trajectories to precompute corrections for future deletion requests.' },
        { label: 'Paper #7', text: 'Developed a method for exact unlearning in random forests by updating only the affected trees.' }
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
      summary: 'Moving representative points lets neighboring sites estimate a Wasserstein barycenter without pooling their data.',
      venue: 'ICLR 2027.',
      links: [
        { href: 'https://openreview.net/forum?id=F6JfzMBdJT', label: 'OpenReview' },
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
      summary: 'In tests of five language models, misleading explanations sometimes made biased advice more persuasive.',
      venue: 'ICLR 2027.',
      links: [{ href: 'https://openreview.net/forum?id=hPMK4TNqK6', label: 'OpenReview' }]
    },
    {
      number: 3,
      slug: 'Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models',
      titleParts: [
        { text: 'Illusory Pattern Perception', emph: true }, { text: ' Drives Spurious Inference in Large Language Models' }
      ],
      authors: 'Peihua Mai*, Zhuoyan Shao*, Xinbao Qiao*, Meng Zhang, Xinyue Zhou†, Yan Pang†',
      summary: 'Most models tested favored the company with more reports when both had the same proportion of favorable coverage.',
      venue: 'NeurIPS 2026.',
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
      summary: 'Filtering synthetic data against a biased reference set can accelerate the loss of rare categories across generations.',
      venue: 'ICML 2026.',
      links: [
        { href: 'https://openreview.net/forum?id=FFXvnzM254', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2606.13732', label: 'arXiv' },
        { href: 'https://github.com/XinbaoQiao/When-Sample-Selection-Bias-Precipitates-Model-Collapse', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 5,
      slug: 'Soft_Weighted_Machine_Unlearning',
      titleParts: [
        { text: 'Beyond Binary Erasure: ' }, { text: 'Soft-Weighted Unlearning', emph: true }, { text: ' for Fairness and Robustness' }
      ],
      authors: 'Xinbao Qiao, Ningning Ding, Yushi Cheng, Meng Zhang†',
      summary: 'In the tasks studied, reducing sample weights often preserved more accuracy than removing the same examples.',
      venue: 'AAAI 2026.',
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
      summary: 'Precomputing a correction for each record reduces the time needed for certified unlearning but requires extra storage.',
      venue: 'ICLR 2025.',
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
      summary: 'Deferring tree repairs can reduce repeated work while shifting some of the deletion cost to later predictions.',
      venue: 'ICLR 2025.',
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
      summary: 'Nodes share a frozen encoder and communicate only with neighbors to learn class prototypes while keeping training data local.',
      venue: 'Under review.',
      links: []
    }
  ]
};

const zh: CvDocumentModel = {
  name: '乔鑫宝',
  profile: '乔鑫宝是香港中文大学信息工程系博士生。他的研究旨在让资源有限的个人和机构也能使用人工智能，并保障系统在大规模应用中的可靠性。',
  researchAreas: [
    { slug: 'AI_and_Networks', label: 'AI 与网络', focus: '面向网络优化的机器学习与面向分布式训练和推理的网络设计' },
    { slug: 'Data_Centric_Machine_Learning', label: '以数据为中心的机器学习', focus: '训练数据的获取、使用与删除' },
    { slug: 'Trustworthy_AI', label: '可信 AI', focus: '人工智能系统的可靠性、可解释性与可控性' }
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
      brief: '研究各设备如何在保留本地数据的前提下协同学习。',
      papers: [
        { label: 'Paper #1', text: '通过相邻站点交换代表点，共同估计数据分布。' },
        { label: 'Paper #8', text: '设计去中心化分类方法 DeCenter，用 Wasserstein 重心为每个类别学习多个原型。' }
      ]
    },
    {
      title: '新加坡国立大学重庆研究院全职科研实习',
      when: '重庆，2025 年 6 月至 12 月',
      brief: '研究合成数据筛选偏差和语言模型判断的可靠性。',
      papers: [
        { label: 'Paper #4', text: '分析样本选择偏差在多轮合成数据训练中的累积过程。' },
        { label: 'Paper #3', text: '通过三项实验比较证据数量对人和语言模型判断的影响。' }
      ]
    },
    {
      title: '浙江大学硕士研究',
      when: '浙江，2023 年 3 月至 2025 年 12 月',
      brief: '研究如何衡量、调整和消除单条训练样本对模型的影响。',
      papers: [
        { label: 'Paper #5', text: '设计样本加权方法，兼顾模型准确率与公平性或鲁棒性。' },
        { label: 'Paper #6', text: '利用训练轨迹为每条记录预先计算修正量，加快删除请求的处理。' },
        { label: 'Paper #7', text: '为随机森林设计精确遗忘方法，只更新受删除请求影响的树。' }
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
      summary: '各站点通过移动代表点并与邻居交换位置信息，在保留本地数据的同时估计共同的 Wasserstein 重心。',
      venue: 'ICLR 2027.',
      links: [
        { href: 'https://openreview.net/forum?id=F6JfzMBdJT', label: 'OpenReview' },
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
      summary: '在五个语言模型的实验中，错误的解释有时会让带有偏见的建议更有说服力。',
      venue: 'ICLR 2027.',
      links: [{ href: 'https://openreview.net/forum?id=hPMK4TNqK6', label: 'OpenReview' }]
    },
    {
      number: 3,
      slug: 'Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models',
      titleParts: [
        { text: 'Illusory Pattern Perception', emph: true }, { text: ' Drives Spurious Inference in Large Language Models' }
      ],
      authors: '麦佩华*、邵卓妍*、乔鑫宝*、张萌、周欣悅†、庞严†',
      summary: '两家公司的正面报道占比相同时，多数受测模型更愿意投资报道较多的公司。',
      venue: 'NeurIPS 2026.',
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
      summary: '用有偏的参考样本筛选合成数据，可能让少见类别在多轮训练中更快消失。',
      venue: 'ICML 2026.',
      links: [
        { href: 'https://openreview.net/forum?id=FFXvnzM254', label: 'OpenReview' },
        { href: 'https://arxiv.org/abs/2606.13732', label: 'arXiv' },
        { href: 'https://github.com/XinbaoQiao/When-Sample-Selection-Bias-Precipitates-Model-Collapse', label: 'Code (GitHub)' }
      ]
    },
    {
      number: 5,
      slug: 'Soft_Weighted_Machine_Unlearning',
      titleParts: [
        { text: 'Beyond Binary Erasure: ' }, { text: 'Soft-Weighted Unlearning', emph: true }, { text: ' for Fairness and Robustness' }
      ],
      authors: '乔鑫宝、丁宁宁、程雨诗、张萌†',
      summary: '在所测任务中，降低样本权重通常比直接删除相同样本保留了更高的准确率。',
      venue: 'AAAI 2026.',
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
      summary: '预先存储每条记录的修正量可以缩短认证遗忘的响应时间，但需要额外的存储空间。',
      venue: 'ICLR 2025.',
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
      summary: '推迟决策树分支的重建可以减少重复计算，部分删除成本会转移到后续预测。',
      venue: 'ICLR 2025.',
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
      summary: '各节点使用同一个冻结的预训练编码器，仅与邻居通信，为每个类别共同学习多个原型，训练数据保留在本地。',
      venue: '在审。',
      links: []
    }
  ]
};

export function getCvDocument(language: CvLanguage): CvDocumentModel {
  return language === 'zh' ? zh : en;
}
