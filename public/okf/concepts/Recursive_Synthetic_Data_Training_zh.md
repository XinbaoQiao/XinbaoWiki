---
type: 研究概念
title: 递归合成数据训练
description: 一代模型的输出成为下一代的训练样本，生成和筛选中的偏差也可能随之传递。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T13:43:31.309Z'
content_hash: 'sha256:1849108ea4fbcf8f5f18252ef16b6ff87b8f4ec7c3a755052a0c038a837e8bdc'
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
  document_id: 'wiki:Recursive_Synthetic_Data_Training_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-3e9d5d7dceceebc1
source_path: wiki/Recursive_Synthetic_Data_Training_zh.md
---
在**递归合成数据训练**中，一代模型生成的样本会进入下一代模型的训练集。研究者可以主动选取这些样本做自训练。生成的文章被收进后续训练语料时，同样的过程也可能在无意间发生。[^recursive]

## 代际分布偏移

生成样本中的分布偏差会进入下一代训练集。同一种偏差反复出现时，一些罕见特征可能逐渐消失。这种多样性流失是[模型坍缩](./Model_Collapse_zh.md)的一种表现。

## 参考数据有限时的筛选

[乔鑫宝](./Qiao_Xinbao_zh.md)等人在[样本选择偏差与模型坍缩研究](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)中比较了本地筛选与多方协作筛选。在[协作网络](./AI_and_Networks_zh.md)中，真实样本较少的站点可以利用其他站点的观测核验陌生的样本。

## 参见

- [合成数据（概念）](./Synthetic_Data_zh.md)
- [样本选择偏差](./Sample_Selection_Bias_zh.md)

[^recursive]: Shumailov 等人的 [“AI models collapse when trained on recursively generated data”](https://www.nature.com/articles/s41586-024-07566-y)（*Nature* 631，2024）研究了这一递归过程，并表明无差别复用会逐步丢失原始分布信息；其实验也显示，保留部分原始数据时退化较轻。
