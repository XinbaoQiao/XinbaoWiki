---
type: 研究专题
title: 数据选择
description: 样本选择和权重分配对数据覆盖范围与模型表现的影响。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T11:36:31.687Z'
content_hash: 'sha256:e04925f46084f3b732a4f12951d62d3d60f5b3b3c8666cb94edd56d870591b06'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
language: zh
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
  document_id: 'wiki:Data_Selection_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-766234e11681dad2
  - src-998b6c4324199ad3
source_path: wiki/Data_Selection_zh.md
---
**数据选择**决定哪些观测进入训练集或评估集，加权则决定每条观测在其中占多大比重。去掉一条重复记录和删去某个罕见事件的唯一记录，都会缩小数据集，后果却大不相同。

## 样本代表性

一条异常记录可能标错了，也可能是重要的例外。筛选器偏爱熟悉的样本时，入选记录的平均得分可能上升，某些群体却被整体排除。对照目标人群，检查哪些记录没能入选，有助于发现[样本选择偏差](./Sample_Selection_Bias_zh.md)。

## 样本权重与模型效用

直接筛选决定样本去留。加权则允许保留一条把握不大的观测，同时减少它对训练结果的影响。[影响函数](./Influence_Functions_zh.md)可以估计小幅调整权重会让预测改变多少。评价调整效果时，还要分别查看各群体的误差和模型在独立数据上的表现。

## 代表性研究

[乔鑫宝](./Qiao_Xinbao_zh.md)等人研究了反复筛选如何缩小生成模型能再现的样本范围。在软加权机器遗忘中，他们考察了权重变化对公平性与鲁棒性的影响。仅仅降低权重无法证明一条记录已被删除。

| 论文 | 会议 |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |

## 参见

- [合成数据（概念）](./Synthetic_Data_zh.md)
