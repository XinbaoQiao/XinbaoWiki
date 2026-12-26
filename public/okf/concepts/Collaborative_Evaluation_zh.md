---
type: 研究专题
title: 协作评估
description: 各方掌握的观测和判断标准不同时，如何共同评估模型、预测结果或样本质量。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T13:35:38.580Z'
content_hash: 'sha256:20fd2a78abe0ea86e91f954def1e565569067f55dcc9cc553d7b96857617a73f'
reviewed_at: '2026-12-26T13:35:40.364Z'
review_due: '2027-06-24'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.364Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Collaborative_Evaluation_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Collaborative_Evaluation_zh.md
---
**协作评估**研究多个参与方如何共同判断模型表现、预测结果或样本质量。各方接触的群体和环境可能不同，对错误的判定标准也可能有差异。

## 评估结果代表谁？

同一个模型在大型机构表现良好，在小型机构却可能频繁出错。每条记录权重相同时，结果反映全部记录上的平均表现。每家机构权重相同时，结果反映各机构表现的平均水平。要知道错误集中在哪些群体，还得分组查看。

## 意见不一致说明什么？

低分可能源于样本有误、标准不同，也可能只是评估者缺少相关经验。让各方判断同一批样本，有助于查明分歧的来源。各方接触的群体不同时，[共同的参考分布](./Distributed_Wasserstein_Barycenter_zh.md)可以扩大覆盖范围。如果大家恰好漏掉了同一类情况，即使意见一致，也很难发现这个盲点。

## 代表性研究

乔鑫宝等人研究了多方如何[验证合成数据](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)。他们比较了本地参照与多方参照，考察误删陌生但有效的样本会怎样影响后续几代模型。

## 参见

- [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)
- [数据孤岛](./Data_Silos_zh.md)
- [Wasserstein 几何](./Wasserstein_Geometry_zh.md)
- [合成数据](./Synthetic_Data_and_Model_Collapse_zh.md)
