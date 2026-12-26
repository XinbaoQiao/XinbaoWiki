---
type: 研究概念
title: 模型坍缩
description: 递归模型训练中的分布退化。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T18:29:47.270Z'
content_hash: 'sha256:c8b55ac1df2212129f759181705cffa62894326301ea1a5293496edfb057f568'
reviewed_at: '2026-12-26T18:29:48.848Z'
review_due: '2027-06-24'
language: zh
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T18:29:48.848Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Model_Collapse_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-3e9d5d7dceceebc1
source_path: wiki/Model_Collapse_zh.md
---
**模型坍缩** 是模型在递归使用生成或有偏数据训练时，逐渐丢失原始数据分布信息的退化过程。坍缩可以表现为模式丢失、多样性下降、类别比例扭曲或样本质量随代际恶化。[^collapse]

## 罕见事件的流失

模型坍缩是 [合成数据](./Synthetic_Data_and_Model_Collapse_zh.md) 研究关注的一类失效。合成数据并非天然有害；失效取决于生成数据如何被选择、混合和复用。这种风险凸显了数据治理和协作验证的重要性。低资源条件下的风险尤其值得关注：如果尾部区域一开始就覆盖不足，坍缩可能更早发生，并且更严重影响代表不足的内容。

## 局部筛选的放大效应

原始记录分散在[数据孤岛](./Data_Silos_zh.md)中时，本地筛选器可能反复剔除其他站点常见的样本。乔鑫宝等人在[ICML 2026 论文](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)中考察了这一机制。利用[Wasserstein 几何](./Wasserstein_Geometry_zh.md)中的分布距离，可以逐代衡量生成分布偏离参考分布的程度。

## 参见

- [递归合成数据训练](./Recursive_Synthetic_Data_Training_zh.md)
- [样本选择偏差](./Sample_Selection_Bias_zh.md)

[^collapse]: Shumailov 等人的 [“AI models collapse when trained on recursively generated data”](https://www.nature.com/articles/s41586-024-07566-y)（*Nature* 631，2024）在无差别递归使用生成数据的背景下定义模型坍缩，并在语言模型、变分自编码器和高斯混合模型中报告了该现象。
