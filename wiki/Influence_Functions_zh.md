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
name: 影响函数
language: zh
summary: 小幅提高某条训练记录的权重时，影响函数可以估计模型参数或某次预测会改变多少。
occupation: 研究概念
research_parent: Data_Selection_zh
show_summary: false
translation_of: Influence_Functions
---
假设要找出哪些训练记录最影响一次错误预测。逐条改动记录再重新训练，计算代价很高。**影响函数**利用损失函数的梯度和曲率，估计稍微调高或调低一条记录的权重会怎样改变预测。[^influence]

## 训练样本对预测的影响

同一条记录的权重略有变化，对不同预测结果的影响可能相差很大。在[[Data_Selection|数据选择]]中，这种敏感性估计有助于找出需要复核的记录。在[[Machine_Unlearning|机器遗忘]]中，它可以用于近似计算删除记录的影响。

## 数据删除中的影响估计

在[[Hessian_Free_Online_Certified_Unlearning|在线认证遗忘]]中，研究者在训练结束后利用参数更新轨迹，为每条记录预先估计删除它所需的修正量。[[Soft_Weighted_Machine_Unlearning|软加权遗忘]]则估计样本权重的变化对预测效用以及公平性或鲁棒性指标的影响。

## 参见

- [[Fairness_and_Robustness|公平性与鲁棒性]]

[^influence]: Koh 和 Liang 的 “Understanding Black-box Predictions via Influence Functions”（ICML 2017）把经典影响函数思想重新引入现代机器学习预测解释。
