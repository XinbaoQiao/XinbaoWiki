---
type: 研究专题
title: 公平性与鲁棒性
description: 不同群体之间的预测误差差异，以及环境变化下模型表现的稳定性。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T11:36:31.706Z'
content_hash: 'sha256:c4fb3df32adbf84dbbba8c98c9cb00a1fcaa951f094feef7f23f6da2e715d20b'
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

在软加权遗忘研究中，[乔鑫宝](./Qiao_Xinbao_zh.md)等人考察了[调整训练样本权重](./Data_Selection_zh.md)对群体差异、鲁棒性和模型整体效用的影响。这种[以数据为中心的方法](./Data_Centric_Machine_Learning_zh.md)使[机器遗忘](./Machine_Unlearning_zh.md)也能用于只需减弱样本影响的情形。

| 论文 | 会议 |
| --- | --- |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |

## 参见

- [影响函数](./Influence_Functions_zh.md)
