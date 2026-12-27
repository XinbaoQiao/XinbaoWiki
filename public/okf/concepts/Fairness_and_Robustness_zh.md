---
type: 研究专题
title: 公平性与鲁棒性
description: 比较不同群体的错误率，再改变输入或训练条件，检验哪些人更容易被误判、哪些变化会使模型失准。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T14:25:16.644Z'
content_hash: 'sha256:2a181651b7bc413af3e6cc91fc1dfee55f6276cdec1ebf00e8e72abc8dd9435c'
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
  document_id: 'wiki:Fairness_and_Robustness_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-998b6c4324199ad3
source_path: wiki/Fairness_and_Robustness_zh.md
---
一个准确率很高的模型，可能把大部分错误都集中在某个群体上。一个在干净数据上表现良好的模型，也可能在环境变化后频繁出错。**公平性**关注模型的决策及其后果如何分布在不同群体之间。**鲁棒性**关注这些决策对特定变化有多敏感。

## 群体间的预测误差差异

漏判和误报可能带来不同的后果。分别比较各群体的漏判率和误报率，可以看出差异集中在哪类错误上。群体怎样划分、标签是否可靠、每组有多少观测，都会影响差异估计的可信度。

## 数据变化下的鲁棒性

测试可以改变输入质量，在训练标签中引入错误，或调整实际使用场景中各类样本的比例。对照变化前后各群体的表现，可以看出性能下降是普遍现象，还是集中在某一个群体。

## 代表性研究

[乔鑫宝](./Qiao_Xinbao_zh.md)与合作者提出软加权[机器遗忘](./Machine_Unlearning_zh.md)方法，将[以数据为中心的模型调整](./Data_Centric_Machine_Learning_zh.md)表述为[样本权重优化](./Data_Selection_zh.md)问题。该方法通过凸二次规划，在限制预估效用损失的条件下优化公平性或对抗鲁棒性。在所测任务中，连续重加权通常比二元删除保留了更多预测效用。

| 论文 | 会议 |
| --- | --- |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |

## 参见

- [影响函数](./Influence_Functions_zh.md)
