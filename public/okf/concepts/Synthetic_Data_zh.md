---
type: 研究概念
title: 合成数据的定义与用途
description: 用于训练、评估与协作的生成数据。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T11:36:31.743Z'
content_hash: 'sha256:c512d137e8ff9a754060ca5dd4a0cb4fe5932c614e439c1a3ebbe0eb214cf5b7'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
language: zh
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-27T11:37:02.924Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Synthetic_Data_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Synthetic_Data_zh.md
---
**合成数据**是通过模型或模拟过程生成、用于训练或评测的样本。它们可以替代部分实测记录，也可以与实测记录结合使用。

## 合成样本的用途

生成样本可以补充规模较小的训练集，也可以提供难以采集的测试案例。[乔鑫宝](./Qiao_Xinbao_zh.md)参与的[合成数据研究](./Synthetic_Data_and_Model_Collapse_zh.md)还考察了[样本的取舍](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)对后续模型所学分布的影响。

## 跨机构的数据覆盖

在递归训练中，依据少量本地记录进行[样本选择](./Data_Selection_zh.md)，可能反复排除当地少见的有效样本。覆盖范围逐渐缩小，可能加剧[模型坍缩](./Model_Collapse_zh.md)。[协作评估](./Collaborative_Evaluation_zh.md)利用多个站点的记录，为筛选器提供更广的参照。

## 参见

- [递归合成数据训练](./Recursive_Synthetic_Data_Training_zh.md)
