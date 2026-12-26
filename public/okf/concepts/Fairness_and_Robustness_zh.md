---
type: 研究专题
title: 公平性与鲁棒性
description: 如何辨别不同群体承担的错误，并检查条件改变后模型表现是否稳定。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T13:35:38.604Z'
content_hash: 'sha256:f3ca43ac2ff7d768243371201cf1c152e0764e117550a6b6f622a2849d477c51'
reviewed_at: '2026-12-26T13:35:40.369Z'
review_due: '2027-06-24'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.369Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Fairness_and_Robustness_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Fairness_and_Robustness_zh.md
---
一个准确率很高的模型，可能把大部分错误都集中在某个群体上。一个在干净数据上表现良好的模型，也可能在环境变化后频繁出错。**公平性**关注模型的决策及其后果如何分布在不同群体之间。**鲁棒性**关注这些决策对特定变化有多敏感。

## 谁承担了错误的代价？

漏判和误报可能带来不同的后果。分别比较各群体的漏判率和误报率，可以看出差异集中在哪类错误上。群体怎样划分、标签是否可靠、每组有多少观测，都会影响差异估计的可信度。

## 条件改变后，哪些表现能保持稳定？

测试可以改变输入质量，在训练标签中引入错误，或调整实际使用场景中各类样本的比例。对照变化前后各群体的表现，可以看出性能下降是普遍现象，还是集中在某一个群体。

## 代表性研究

在[超越二元擦除](./Soft_Weighted_Machine_Unlearning_zh.md)中，乔鑫宝等人研究了[调整训练样本权重](./Data_Selection_zh.md)对群体差异、鲁棒性和模型整体效用的影响。这种[以数据为中心的方法](./Data_Centric_Machine_Learning_zh.md)把[机器遗忘](./Machine_Unlearning_zh.md)拓展到需要逐步调整样本影响程度的场景。

## 参见

- [超越二元擦除](./Soft_Weighted_Machine_Unlearning_zh.md)
- [机器遗忘](./Machine_Unlearning_zh.md)
- [可信 AI](./Trustworthy_AI_zh.md)
- [影响函数](./Influence_Functions_zh.md)
