---
type: 研究专题
title: 合成数据与模型坍缩
description: 生成样本的筛选与反复使用对后续模型输出多样性的影响。
tags:
  - zh
  - research
  - synthetic-data
  - topic
  - 研究专题
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T11:36:31.741Z'
content_hash: 'sha256:05dc5cb75721d45a2876f88e7c96225a45f39c0461b543517f1177c20a550533'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
language: zh
aliases:
  - Synthetic Data and Model Collapse
relations:
  - type: depends-on
    target: Synthetic_Data_zh
    label: 概念基础
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T11:37:02.924Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Synthetic_Data_and_Model_Collapse_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-3e9d5d7dceceebc1
  - src-766234e11681dad2
source_path: wiki/Synthetic_Data_and_Model_Collapse_zh.md
---
[合成数据](./Synthetic_Data_zh.md)可以补充成本高昂或难以获取的真实观测。当模型用上一代模型的输出进行训练时，上一代遗漏的特征也可能在新训练集中缺席。经过多轮训练，生成分布可能逐渐偏离原始分布，出现**模型坍缩**。

## 各代训练集的构成

在[递归训练](./Recursive_Synthetic_Data_Training_zh.md)中，生成样本可以替代先前的观测，也可以追加到逐步扩大的数据集中。原始数据的占比、生成结果的多样性和筛选方式都会影响后果。一些[模型坍缩](./Model_Collapse_zh.md)研究发现，保留部分原始观测能缓解退化。[^collapse]

## 样本质量与分布覆盖

单看每个生成结果，样本可能都很逼真，整批数据却逐渐失去了少见的类别。用同一组真实观测对照各代输出，有助于分别衡量样本质量和类别覆盖范围。如果参照集小到没有收录某个少数群体，就很难发现该群体已经从生成结果中消失。

## 代表性研究

[乔鑫宝](./Qiao_Xinbao_zh.md)与合作者在合成数据验证中考察了[样本选择偏差](./Sample_Selection_Bias_zh.md)。他们研究本地筛选器如何反复排除陌生样本，以及[其他地点的观测](./Collaborative_Evaluation_zh.md)能否弥补验证者的经验空白。

| 论文 | 会议 |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |

## 参见

- [数据选择](./Data_Selection_zh.md)
- [数据孤岛](./Data_Silos_zh.md)

[^collapse]: Shumailov 等人的 [“AI models collapse when trained on recursively generated data”](https://www.nature.com/articles/s41586-024-07566-y)（*Nature* 631，755-759，2024）是递归模型坍缩问题的一手参考，并报告了保留部分原始数据时退化减轻的结果。
