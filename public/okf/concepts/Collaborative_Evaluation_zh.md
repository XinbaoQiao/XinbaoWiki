---
type: 研究概念
title: 协作评估
description: 各方仅掌握部分数据时，如何共同判断生成样本是否可信。
tags:
  - zh
  - research
  - concept
  - 研究概念
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-18T13:23:23.991Z'
content_hash: 'sha256:f13d553a21664d98a738306a9ffdd56dd7cf4285e9f3d435a7135b1c4ea0f257'
reviewed_at: '2026-12-18T13:25:32.244Z'
review_due: '2027-06-16'
language: zh
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-18T13:25:32.244Z'
  reviewDue: '2027-06-16'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Collaborative_Evaluation_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Collaborative_Evaluation_zh.md
---
**协作评估** 指多个参与方共同提供关于模型行为、数据质量或分布漂移的证据。在跨数据孤岛设置中，每个参与者只有本地观测，没有任何一方完整掌握全局分布。

## 研究背景

协作评估涉及 [数据孤岛](./Data_Silos_zh.md)、[Wasserstein 几何](./Wasserstein_Geometry_zh.md) 和 [AI 与网络](./AI_and_Networks_zh.md)。中心化基准假设所有相关数据都能汇集并标注在一个地方；协作评估则追问：在局部且可能有偏的信号中，各方能共同推断出什么，尤其是当部分参与方处于低资源条件下时。

## 与乔鑫宝工作的关系

在 [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) 中，协作评估用于分析原始数据分布被切分在多个低资源孤岛中时，递归合成数据训练为何会失败。该项目使用 基于 Wasserstein 几何的分布代理，把生成行为与多方证据进行比较。这体现了乔鑫宝的系统视角：可靠 AI 不只取决于模型如何训练，也取决于证据如何共享。

## 参见

- [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)
- [数据孤岛](./Data_Silos_zh.md)
- [Wasserstein 几何](./Wasserstein_Geometry_zh.md)
- [合成数据](./Synthetic_Data_and_Model_Collapse_zh.md)
