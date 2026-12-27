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
modified: '2026-12-27T11:45:15.438Z'
content_hash: 'sha256:39cb26921b012b2d63aca1b87a33a077054b2d865ed5d9e8e0ecf6a990b1e41e'
reviewed_at: '2026-12-27T11:45:18.508Z'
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
  reviewedAt: '2026-12-27T11:45:18.508Z'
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
**以数据为中心的机器学习**研究训练数据的选择和处理对模型表现的影响。[乔鑫宝](./Qiao_Xinbao_zh.md)关注样本如何进入训练集、如何影响预测，以及消除这种影响需要付出的代价。

## 数据获取

真实观测有限时，[合成数据生成](./Synthetic_Data_zh.md)技术可以补充训练样本。生成过程和样本质量会影响隐私保护与模型的泛化能力。只参考本地记录的筛选器可能把罕见但有效的样本当成错误。[多方协作评估](./Collaborative_Evaluation_zh.md)可以借助其他站点的记录核验这些样本。反复误删罕见样本会缩小后续训练集的覆盖范围，可能引发[模型坍缩](./Synthetic_Data_and_Model_Collapse_zh.md)。

## 数据使用

[样本选择与加权](./Data_Selection_zh.md)决定哪些记录参与训练，以及每条记录的相对贡献。数据分散在多台设备上时，[网络条件](./AI_and_Networks_zh.md)还会限制设备能交换的信息和更新频率。协同学习算法的设计需要考虑这些限制。

## 数据删除

从存储系统删除一条记录后，已训练的模型仍然保留着这条记录的影响。[机器遗忘](./Machine_Unlearning_zh.md)研究如何在不重新训练整个模型的情况下消除这种影响。认证删除和随机森林的相关研究考察更新成本与删除保证。软加权遗忘则考察部分保留样本影响对公平性和鲁棒性的作用。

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
