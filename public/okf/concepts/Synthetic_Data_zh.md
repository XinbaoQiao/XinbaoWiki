---
type: 研究概念
title: 合成数据的定义与用途
description: 模型或模拟器生成的样本可以补充实测数据。核验时还要看整批样本能否覆盖少见情形。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T13:43:31.323Z'
content_hash: 'sha256:047940d894dd149671afabe7ffd5db17255d026d2122fd0f04582357724fdbe1'
reviewed_at: '2026-12-27T13:46:48.511Z'
review_due: '2027-06-25'
language: zh
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-27T13:46:48.511Z'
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

假设一组水下照片只拍到少数几种鱼。生成模型可以补充其他鱼类的图像，但筛选器若只认得原来那几种鱼，就可能把新样本删掉。[乔鑫宝](./Qiao_Xinbao_zh.md)参与的[合成数据研究](./Synthetic_Data_and_Model_Collapse_zh.md)考察了这种[筛选偏差](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)在多轮训练中的后果。

## 跨机构的数据覆盖

用覆盖面偏窄的本地记录做[样本选择](./Data_Selection_zh.md)，可能让少见类别在一轮轮训练中逐渐消失，加剧[模型坍缩](./Model_Collapse_zh.md)。[协作评估](./Collaborative_Evaluation_zh.md)让筛选器有机会用其他站点的观测核验这些样本。

## 参见

- [递归合成数据训练](./Recursive_Synthetic_Data_Training_zh.md)
