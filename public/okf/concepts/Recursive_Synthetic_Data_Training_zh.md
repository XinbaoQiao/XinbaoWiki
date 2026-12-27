---
type: 研究概念
title: 递归合成数据训练
description: 反复使用前代模型生成的数据进行训练。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T11:36:31.730Z'
content_hash: 'sha256:41e181c2c30828cc98da00dcc7ed453e560f95351280d0ab54db427b8a253941'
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
  document_id: 'wiki:Recursive_Synthetic_Data_Training_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-3e9d5d7dceceebc1
source_path: wiki/Recursive_Synthetic_Data_Training_zh.md
---
**递归合成数据训练** 是指某一代模型生成的数据进入后一代模型训练集的过程。它可能是有意设计的，例如自训练或合成数据自举；也可能是偶然发生的，例如生成内容进入未来训练语料。[^recursive]

## 代际分布偏移

生成样本中的分布偏差会进入下一代训练集。同一种偏差反复出现时，一些罕见特征可能逐渐消失。这种多样性流失是[模型坍缩](./Model_Collapse_zh.md)的一种表现。

## 参考数据有限时的筛选

[乔鑫宝](./Qiao_Xinbao_zh.md)等人在[样本选择偏差与模型坍缩研究](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)中比较了本地筛选与多方协作筛选。在[协作网络](./AI_and_Networks_zh.md)中，真实样本较少的站点可以利用其他站点的观测核验陌生的样本。

## 参见

- [合成数据（概念）](./Synthetic_Data_zh.md)
- [样本选择偏差](./Sample_Selection_Bias_zh.md)

[^recursive]: Shumailov 等人的 [“AI models collapse when trained on recursively generated data”](https://www.nature.com/articles/s41586-024-07566-y)（*Nature* 631，2024）研究了这一递归过程，并表明无差别复用会逐步丢失原始分布信息；其实验也显示，保留部分原始数据时退化较轻。
