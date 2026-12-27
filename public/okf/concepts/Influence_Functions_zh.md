---
type: 研究概念
title: 影响函数
description: 小幅提高某条训练记录的权重时，影响函数可以估计模型参数或某次预测会改变多少。
tags:
  - zh
  - research
  - concept
  - 研究概念
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T13:43:31.247Z'
content_hash: 'sha256:f140316910b6900c74b9f8d8b08e171c12c0d37e222a50b65f4f7fc3d7029aa1'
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
  document_id: 'wiki:Influence_Functions_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Influence_Functions_zh.md
---
假设要找出哪些训练记录最影响一次错误预测。逐条改动记录再重新训练，计算代价很高。**影响函数**利用损失函数的梯度和曲率，估计稍微调高或调低一条记录的权重会怎样改变预测。[^influence]

## 训练样本对预测的影响

同一条记录的权重略有变化，对不同预测结果的影响可能相差很大。在[数据选择](./Data_Selection_zh.md)中，这种敏感性估计有助于找出需要复核的记录。在[机器遗忘](./Machine_Unlearning_zh.md)中，它可以用于近似计算删除记录的影响。

## 数据删除中的影响估计

在[在线认证遗忘](./Hessian_Free_Online_Certified_Unlearning_zh.md)中，研究者在训练结束后利用参数更新轨迹，为每条记录预先估计删除它所需的修正量。[软加权遗忘](./Soft_Weighted_Machine_Unlearning_zh.md)则估计样本权重的变化对预测效用以及公平性或鲁棒性指标的影响。

## 参见

- [公平性与鲁棒性](./Fairness_and_Robustness_zh.md)

[^influence]: Koh 和 Liang 的 “Understanding Black-box Predictions via Influence Functions”（ICML 2017）把经典影响函数思想重新引入现代机器学习预测解释。
