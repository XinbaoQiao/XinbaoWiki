---
type: 研究概念
title: 数据孤岛
description: 各机构保留本地记录时，可以交换分布信息，识别单个站点缺少的样本。
tags:
  - zh
  - research
  - concept
  - 研究概念
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T13:43:31.207Z'
content_hash: 'sha256:5f0703d6bdc867cea085ea5c6255e061bab862d7ea86db57c3f10a76472517b3'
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
  document_id: 'wiki:Data_Silos_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Data_Silos_zh.md
---
当不同机构的记录因隐私规定、存储方式或地理位置而难以集中使用时，就形成了**数据孤岛**。即使一家机构积累了大量记录，也可能缺少其他机构经常遇到的情形。

## 局部数据覆盖

在[网络协作学习](./AI_and_Networks_zh.md)中，各方可以把原始记录留在当地，只交换各类样本所占的比例等统计信息。这样，参与者就能比较各自掌握的数据覆盖了哪些情况。

## 本地筛选中的选择偏差

在[合成样本筛选实验](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)中，当各地样本构成不同时，只参考本地观测的筛选器可能反复排除有效样本。引入多方参照后，后续模型能生成更多种类的图像。

## 参见

- [分布式学习](./Distributed_Learning_zh.md)
- [协作评估](./Collaborative_Evaluation_zh.md)
