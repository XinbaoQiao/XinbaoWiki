---
type: 研究方向
title: 以数据为中心的机器学习
description: 数据获取、使用与删除对模型行为的影响。
tags:
  - zh
  - research
  - area
  - 研究方向
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T05:59:31.928Z'
content_hash: 'sha256:1031361c2cf56b3313402ed442d65c39d32c7026f72163a2a016ba14d44598a4'
reviewed_at: '2026-12-27T05:59:55.442Z'
review_due: '2027-06-25'
language: zh
aliases:
  - Data-Centric Machine Learning
  - 数据全生命周期
  - 数据选择与加权
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T05:59:55.442Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Data_Centric_Machine_Learning_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-508cc93a8723d9eb
  - src-766234e11681dad2
  - src-998b6c4324199ad3
source_path: wiki/Data_Centric_Machine_Learning_zh.md
---
**以数据为中心的机器学习**研究训练数据的选择和处理对模型表现的影响。乔鑫宝的研究涵盖数据获取、数据使用和数据删除三个阶段。

## 数据获取

乔鑫宝研究[合成数据生成](./Synthetic_Data_zh.md)对数据质量、隐私和模型泛化能力的影响。本地筛选器可能因为缺少参照，把罕见但真实的样本当成错误。如果其他站点有类似记录，[协作评估](./Collaborative_Evaluation_zh.md)就能为筛选提供更多依据。反复误删罕见样本可能使后续训练集的覆盖范围逐渐缩小，加剧[模型坍缩](./Synthetic_Data_and_Model_Collapse_zh.md)。

## 数据使用

乔鑫宝研究数据建模、协同优化和学习系统设计。[样本选择与加权](./Data_Selection_zh.md)决定了哪些记录参与训练以及各自的相对贡献。数据保存在不同设备上时，参与方还要根据[网络条件](./AI_and_Networks_zh.md)决定交换的信息和更新的频率。

## 数据删除

乔鑫宝研究[机器遗忘](./Machine_Unlearning_zh.md)的更新成本和删除保证。从存储系统删除一条记录，模型的参数并不会随之改变。他在认证删除和随机森林两项工作中考察了消除样本影响所需的模型更新。软加权遗忘则研究部分保留样本影响对公平性或鲁棒性的作用。

## 论文

| 论文 | 会议 |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |
| [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning_zh.md) | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |
| [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs_zh.md) | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |

## 参见

- [样本选择偏差](./Sample_Selection_Bias_zh.md)
- [影响函数](./Influence_Functions_zh.md)
