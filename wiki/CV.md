---
type: CV summary
title: Curriculum Vitae
description: >-
  Academic CV of Xinbao Qiao, PhD student in Information Engineering at The
  Chinese University of Hong Kong.
tags:
  - en
  - cv
  - profile
  - cv-summary
timestamp: '2026-07-02T19:37:18+08:00'
modified: '2026-12-27T05:10:05.886Z'
content_hash: 'sha256:1dd3057ae61095f7f999906f31ae75cf23fc595f84eb966d3348f2f83fc38bab'
reviewed_at: '2026-12-27T05:12:58.976Z'
review_due: '2027-03-27'
name: Curriculum Vitae
summary: >-
  Academic CV of Xinbao Qiao, PhD student in Information Engineering at The
  Chinese University of Hong Kong.
occupation: CV summary
show_summary: false
---
Xinbao Qiao is a PhD student in Information Engineering at The Chinese University of Hong Kong. His research aims to make AI reliable at scale and accessible to people and institutions with limited resources.

Download the English [résumé](/files/XinbaoQiao_CV.pdf) (PDF).

## Contact

- Phone: [+852-70141618](tel:+85270141618)
- Email: [xinbaoqiao@link.cuhk.edu.hk](mailto:xinbaoqiao@link.cuhk.edu.hk)
- Homepage: [xinbaopedia.top](https://xinbaopedia.top/)
- GitHub: [GitHub](https://github.com/XinbaoQiao)
- LinkedIn: [LinkedIn](https://www.linkedin.com/in/xinbaoqiao/)
- Google Scholar: [Google Scholar](https://scholar.google.com/citations?view_op=search_authors&mauthors=Xinbao+Qiao)

## Research interests

- **[[AI_and_Networks|AI and Networks]]** AI for network optimization and network design for distributed learning and inference.
- **[[Data_Centric_Machine_Learning|Data-Centric Machine Learning]]** Acquisition, use and deletion of training data.
- **[[Trustworthy_AI|Trustworthy AI]]** Reliability, interpretability and controllability of AI systems.

## Education

- **[[The_Chinese_University_of_Hong_Kong|The Chinese University of Hong Kong]]** PhD student in Information Engineering. Advisor: [Angela Yingjun Zhang](https://www.ie.cuhk.edu.hk/faculty/zhang-yingjun-angela/). Aug 2026 – present.
- **[[Zhejiang_University|Zhejiang University]]** M.Eng. in Artificial Intelligence. Advisor: [Meng Zhang](https://person.zju.edu.cn/mengzhang). Class rank 3/25. Sep 2022 – Dec 2025.
- **[[Shandong_University|Shandong University]]** B.Eng. in Communication Engineering. Sep 2018 – Jul 2022.

## Experience

- **Doctoral Research at The Chinese University of Hong Kong**, Hong Kong, Aug 2026 – present. Studies how devices can learn from distributed data while keeping individual records local.
  - Paper #1: Estimated a shared distribution by exchanging representative points between neighboring sites.
  - Paper #8: Designed DeCenter to learn multiple prototypes per class using Wasserstein barycenters.
- **Full-Time Research Internship at [[NUSRI_CQ|NUS (Chongqing) Research Institute]]**, Chongqing, Jun – Dec 2025. Studied bias in synthetic data selection and the reliability of language model judgments.
  - Paper #4: Traced how selection bias compounds across rounds of training on synthetic data.
  - Paper #3: Compared how the amount of evidence shaped human and model judgments in three experiments.
- **Master’s Research at Zhejiang University**, Zhejiang, Mar 2023 – Dec 2025. Studied how to measure, adjust and remove the influence of individual training examples.
  - Paper #5: Adjusted training weights to improve fairness or robustness while limiting the loss of accuracy.
  - Paper #6: Used training trajectories to precompute corrections for future deletion requests.
  - Paper #7: Developed a method for exact unlearning in random forests by updating only the affected trees.

## Open-Source Contributions and Academic Service

- **Research code releases**: software for distributed optimization, machine unlearning and synthetic data selection.
- **Xinbaopedia**: academic website with research articles, publications and open-source projects.
- **Academic service, 2026**: reviewer for ICML, NeurIPS, and AAAI. Recognized as a Top Reviewer at NeurIPS 2026.
- **Academic service, 2025**: reviewer for NeurIPS, ICLR, AAAI, and IEEE TNNLS.

## Publications

Asterisks (*) denote co-first authorship; daggers (†) denote corresponding authors.

Link icons: OpenReview · arXiv · Code (GitHub) · Publisher.

- **Paper #1: [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]]**.\
  **Xinbao Qiao**, Bokai Hou, Peihua Mai†, Wenqian Li, Wenjing Yan†, Ying-Jun Angela Zhang.\
  Moving representative points lets neighboring sites estimate a Wasserstein barycenter without pooling their data.\
  ICLR 2027.\
  Links: [OpenReview](https://openreview.net/forum?id=F6JfzMBdJT), [GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter).
- **Paper #2: [[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]]**.\
  Xin Liu, Hao Zheng, Peihua Mai, **Xinbao Qiao**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren.\
  In tests of five language models, misleading explanations sometimes made biased advice more persuasive.\
  ICLR 2027.\
  Links: [OpenReview](https://openreview.net/forum?id=hPMK4TNqK6).
- **Paper #3: [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]]**.\
  Peihua Mai\*, Zhuoyan Shao\*, **Xinbao Qiao**\*, Meng Zhang, Xinyue Zhou†, Yan Pang†.\
  Most models tested favored the company with more reports when both had the same proportion of favorable coverage.\
  NeurIPS 2026, accepted.\
  Links: [OpenReview](https://openreview.net/forum?id=VLcmdFfRQc), [arXiv](https://arxiv.org/abs/2610.07791), [GitHub](https://github.com/NusIoraPrivacy/illusory).
- **Paper #4: [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]]**.\
  **Xinbao Qiao**†, Xianglong Du, Wei Liu, Jingqi Zhang, Peihua Mai, Meng Zhang†, Yan Pang†.\
  Filtering synthetic data against a biased reference set can accelerate the loss of rare categories across generations.\
  ICML 2026.\
  Links: [OpenReview](https://openreview.net/forum?id=FFXvnzM254), [arXiv](https://arxiv.org/abs/2606.13732), [GitHub](https://github.com/XinbaoQiao/When-Sample-Selection-Bias-Precipitates-Model-Collapse).
- **Paper #5: [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]]**.\
  **Xinbao Qiao**, Ningning Ding, Yushi Cheng, Meng Zhang†.\
  In the tasks studied, reducing sample weights often preserved more accuracy than removing the same examples.\
  AAAI 2026.\
  Links: [OpenReview](https://openreview.net/forum?id=bCPJ6Jiqv7), [arXiv](https://arxiv.org/abs/2505.18783), [AAAI](https://ojs.aaai.org/index.php/AAAI/article/view/39681).
- **Paper #6: [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]]**.\
  **Xinbao Qiao**, Meng Zhang†, Ming Tang, Ermin Wei.\
  Precomputing a correction for each record reduces the time needed for certified unlearning but requires extra storage.\
  ICLR 2025.\
  Links: [OpenReview](https://openreview.net/forum?id=C3TrHWanh5), [arXiv](https://arxiv.org/abs/2404.01712), [GitHub](https://github.com/XinbaoQiao/Hessian-Free-Certified-Unlearning).
- **Paper #7: [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]]**.\
  Shurong Wang, Zhuoyang Shen, **Xinbao Qiao**, Tongning Zhang, Meng Zhang†.\
  Deferring tree repairs can reduce repeated work while shifting some of the deletion cost to later predictions.\
  ICLR 2025.\
  Links: [OpenReview](https://openreview.net/forum?id=nsCOeCLR8e), [arXiv](https://arxiv.org/abs/2410.01588), [GitHub](https://github.com/shurongwang/DynFrs).
- **Paper #8: DeCenter: Decentralized Learning as Optimal Transport for Barycentric Multi-Prototype Classification**.\
  **Xinbao Qiao**, Wenjing Yan†, Ying-Jun Angela Zhang.\
  Nodes share a frozen encoder and communicate only with neighbors to learn class prototypes while keeping training data local.\
  Under review.
