---
type: 研究专题
title: 数据选择
description: 筛选决定哪些记录进入训练集，加权决定模型在多大程度上从每条记录中学习。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T14:25:16.626Z'
content_hash: 'sha256:8f010e525f0dbbeb37e0e7ec16c36b859167a866924651b54755465f08321943'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T14:25:37.748Z'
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

[乔鑫宝](./Qiao_Xinbao_zh.md)与合作者研究了筛选和加权对模型行为的不同影响。在合成数据递归训练中，有偏筛选可能加速模型坍缩。在公平性和鲁棒性研究中，团队将样本权重设为连续变量，通过凸二次规划限制预估效用损失。

| 论文 | 会议 |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |

## 参见

- [合成数据（概念）](./Synthetic_Data_zh.md)
