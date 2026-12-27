---
type: 项目概览
title: 研究项目
description: 分布式估计、合成数据验证、训练数据的删除与重加权、语言模型判断。
tags:
  - zh
  - project
  - overview
  - 项目概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T11:36:31.725Z'
content_hash: 'sha256:a61e439e9cc7f6a04ba72bbf0ee18e86229f8b547336d1769a5f3b377203366e'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-03-27'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T11:37:02.924Z'
  reviewDue: '2027-03-27'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Projects_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-508cc93a8723d9eb
  - src-766234e11681dad2
  - src-998b6c4324199ad3
  - src-9c87e838427e2bfd
  - src-b005562340a1c871
  - src-ea6243f5808c707b
source_path: wiki/Projects_zh.md
---
[乔鑫宝](./Qiao_Xinbao_zh.md)与合作者研究网络中的分布估计、合成数据验证、训练数据的删除与重加权，以及语言模型判断的可靠性。

## 去中心化 Wasserstein 重心估计

自 2024 年起，他研究通信在网络化学习中的作用。各站点在本地保留原始观测，与邻居交换代表点的位置，共同估计一个[参考分布](./Distributed_Wasserstein_Barycenter_zh.md)。研究分别衡量全网平均估计的准确性与各节点估计的一致性。 [GitHub 代码](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

| 论文 | 会议 |
| --- | --- |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |

## 递归训练中的合成数据验证

2025 年至 2026 年，团队研究跨机构的合成数据验证。一批[合成样本](./Synthetic_Data_and_Model_Collapse_zh.md)被选入训练集后，筛选的影响可能延续好几代。研究比较仅凭本地记录筛选和[多方协作验证](./Collaborative_Evaluation_zh.md)两种做法，追踪哪些少见但有效的样本得以保留。

| 论文 | 会议 |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |

## 训练数据的删除与重加权

2023 年至 2026 年，他研究训练样本对模型的影响及其调整方法。在线认证遗忘和随机森林的局部更新都能减少处理连续[删除请求](./Machine_Unlearning_zh.md)所需的重复计算。软加权遗忘通过调节样本权重，尝试改善模型的[公平性或鲁棒性](./Fairness_and_Robustness_zh.md)。优化时设定的上限只约束预计的性能损失，实际变化还需用未参与训练的数据检验。

| 论文 | 会议 |
| --- | --- |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |
| [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning_zh.md) | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |
| [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs_zh.md) | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |

## 语言模型的证据利用与判断

[语言模型可靠性](./LLM_Reliability_zh.md)项目分别考察初次判断和后续改判。第一项研究固定正面报道的比例，改变各群体出现的次数。第二项研究改变同伴建议所附的依据，分别统计模型改正错误和放弃正确答案的频率。

| 论文 | 会议 |
| --- | --- |
| [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon_zh.md) | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |
| [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md) | [NeurIPS 2026](https://neurips.cc/Conferences/2026)，2026年12月6日至12日，澳大利亚悉尼（主会场）。 |
