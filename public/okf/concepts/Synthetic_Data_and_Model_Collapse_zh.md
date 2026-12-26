---
type: 研究专题
title: 合成数据与模型坍缩
description: 多轮筛选为什么会让少见但有效的样本逐渐消失。
tags:
  - zh
  - research
  - topic
  - 研究专题
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:02:04.293Z'
content_hash: 'sha256:6a222ced80419c7ae132d155c5233bb246361f9d631396cb7366aecaf3e22bc2'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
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
  reviewedAt: '2026-12-26T12:02:47.133Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Synthetic_Data_and_Model_Collapse_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-3e9d5d7dceceebc1
source_path: wiki/Synthetic_Data_and_Model_Collapse_zh.md
---
生成器可能给出一个合理的样本，负责筛选的人或模型却从未见过它。偶尔丢掉一条记录影响有限。如果留下的样本又用来训练下一代生成器，反复筛掉同一类记录就可能让模型越来越难生成它们。

## 一轮筛选怎样影响下一代模型

风险取决于哪些[合成样本](./Synthetic_Data_zh.md)进入训练集，也取决于原始数据保留了多少。在一些[递归训练](./Recursive_Synthetic_Data_Training_zh.md)研究中，保留原始观测能缓解性能退化。[^collapse] 使用合成数据是否会引发[模型坍缩](./Model_Collapse_zh.md)，与具体训练方式有关。

## 验证者见过的真实数据有限时

乔鑫宝与合作者在[ICML 2026 论文](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)中考察了真实观测有限时的[样本选择偏差](./Sample_Selection_Bias_zh.md)。如果验证者的参考数据缺少某一类罕见样本，它就可能在每轮训练前都把这类样本排除在外。

[协作评估](./Collaborative_Evaluation_zh.md)让验证者可以参考另一处的观测。另一处恰好有这类数据时，双方的经验能够互补。如果所有参与方都没见过同一类样本，仅靠汇集现有经验也补不上这块空白。

## 论文

| 论文 | 会议 |
| --- | --- |
| [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | ICML 2026，2026年7月6日至11日，首尔。 |

## 参见

- [数据选择](./Data_Selection_zh.md)
- [数据孤岛](./Data_Silos_zh.md)
- [Wasserstein 几何](./Wasserstein_Geometry_zh.md)

[^collapse]: Shumailov 等人的 [“AI models collapse when trained on recursively generated data”](https://www.nature.com/articles/s41586-024-07566-y)（*Nature* 631，755-759，2024）是递归模型坍缩问题的一手参考，并报告了保留部分原始数据时退化减轻的结果。
