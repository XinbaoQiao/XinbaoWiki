---
type: 研究专题
title: 数据中心 ML
description: 选择训练样本、调整样本权重和修正数据如何改变模型行为。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-18T13:23:24.009Z'
content_hash: 'sha256:e8472260021c7586ee6eaa0995c205173b61ba26212a6bf39c9e8cd384f36623'
reviewed_at: '2026-12-18T13:25:32.239Z'
review_due: '2027-06-16'
language: zh
aliases:
  - Data-Centric Machine Learning
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T13:25:32.239Z'
  reviewDue: '2027-06-16'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Data_Centric_Machine_Learning_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Data_Centric_Machine_Learning_zh.md
---
**数据中心 ML**（data-centric machine learning）研究如何通过改进数据来改变模型表现，将数据与模型结构同样视为重要的改进对象。相关操作包括选择、剪枝、加权、删除、合成和跨方评估。

## 引言

数据中心 ML 研究以数据操作为主要干预手段。有些操作发生在训练之后，例如删除和重加权；有些发生在训练前或训练中，例如剪枝、合成数据筛选和跨孤岛评估。这些数据操作贯穿乔鑫宝早期的机器遗忘工作与当前的 AI 与网络研究。

## 研究背景

[数据选择](./Data_Selection_zh.md)、[样本选择偏差](./Sample_Selection_Bias_zh.md)、[合成数据](./Synthetic_Data_zh.md)、[机器遗忘](./Machine_Unlearning_zh.md) 和 [协作评估](./Collaborative_Evaluation_zh.md) 共同关注：当数据过程发生变化时，模型行为如何变化，哪些数据重要，哪些数据会伤害可靠性，以及哪些数据可以在现实成本约束下被忽略。

## 论文

| 论文 | 会议/状态 |
| --- | --- |
| [无 Hessian 在线认证遗忘](./Hessian_Free_Online_Certified_Unlearning_zh.md) | ICLR 2025，2025年4月24日至28日，新加坡。 |
| [DynFrs：随机森林机器遗忘高效框架](./DynFrs_zh.md) | ICLR 2025，2025年4月24日至28日，新加坡。 |
| [超越二元擦除：用于公平性与鲁棒性的软加权遗忘](./Soft_Weighted_Machine_Unlearning_zh.md) | AAAI 2026，2026年1月20日至27日，新加坡。 |
| [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | ICML 2026，2026年7月6日至11日，首尔。 |

## 与乔鑫宝工作的关系

在乔鑫宝的论文记录中，数据中心 ML 以多种形式出现。机器遗忘中，数据操作是训练后的删除或重加权；模型坍缩工作中，数据操作是递归训练前对真实或合成样本的选择，其中低资源验证场景暴露了本地过滤器可能把稀有有效模式误认为低质量样本的问题。共同主题是让学习系统在真实成本约束下识别“哪些数据重要”。

## 参见

- [数据选择](./Data_Selection_zh.md)
- [样本选择偏差](./Sample_Selection_Bias_zh.md)
- [合成数据](./Synthetic_Data_and_Model_Collapse_zh.md)
- [机器遗忘](./Machine_Unlearning_zh.md)
- [AI 与网络](./AI_and_Networks_zh.md)
