---
type: 研究概念
title: 模型坍缩
description: 连续几代模型用上一代的输出训练，少见类别可能越来越少，直至模型难以再生成它们。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T13:43:31.296Z'
content_hash: 'sha256:b6a18c450e0041d6286b9bd269c77c5a3a086e50fb44f51251b682b1f77720d6'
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
  document_id: 'wiki:Model_Collapse_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-3e9d5d7dceceebc1
source_path: wiki/Model_Collapse_zh.md
---
一个图像模型生成的每张照片都可能很逼真，整批照片却只剩下几种常见的内容。反复用前代输出训练时，模型逐渐丢失原始数据分布的信息，这种退化称为**模型坍缩**。它还可能表现为类别比例失真或单个样本质量下降。[^collapse]

## 罕见事件的流失

反复使用[合成数据](./Synthetic_Data_and_Model_Collapse_zh.md)训练模型时，生成样本的筛选方式和真实数据的占比都会影响模型保留哪些规律。原始数据中少见的特征可能最先消失。

## 局部筛选的放大效应

原始记录分散在[数据孤岛](./Data_Silos_zh.md)中时，本地筛选器可能反复剔除其他站点常见的样本。[乔鑫宝](./Qiao_Xinbao_zh.md)等人在[ICML 2026 论文](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)中考察了这一机制。利用[Wasserstein 几何](./Wasserstein_Geometry_zh.md)中的分布距离，可以逐代衡量生成分布偏离参考分布的程度。

## 参见

- [递归合成数据训练](./Recursive_Synthetic_Data_Training_zh.md)
- [样本选择偏差](./Sample_Selection_Bias_zh.md)

[^collapse]: Shumailov 等人的 [“AI models collapse when trained on recursively generated data”](https://www.nature.com/articles/s41586-024-07566-y)（*Nature* 631，2024）在无差别递归使用生成数据的背景下定义模型坍缩，并在语言模型、变分自编码器和高斯混合模型中报告了该现象。
