---
type: publication
title: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
description: AAAI 2026 论文，研究用于公平性与鲁棒性修正的软加权机器遗忘。
tags:
  - zh
  - publication
  - paper
  - accepted
  - aaai-2026
  - machine-unlearning
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T13:34:25.269Z'
content_hash: 'sha256:f3b67d008454f554b5572c23f5b5c7869757960523965986ae9465f9378ef5de'
reviewed_at: '2026-12-26T13:35:40.378Z'
review_due: '2027-12-26'
language: zh
lifecycle:
  status: confirmed
  confidence: 0.95
  review: on venue/status change
  retention: long-lived semantic memory
  reviewedAt: '2026-12-26T13:35:40.378Z'
  reviewDue: '2027-12-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Soft_Weighted_Machine_Unlearning_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-0642a11373a83c47
  - src-53e1199f272a4df4
  - src-998b6c4324199ad3
  - src-a78d76c8d4e4ee84
source_path: wiki/Soft_Weighted_Machine_Unlearning_zh.md
---
一条样本可能拉大不同群体之间的误差差距，却又有助于提高整体预测准确率。它的影响应该保留多少？作者研究能否逐条调整样本权重，在改善公平性或鲁棒性的同时尽量保留模型的预测效用。

**[乔鑫宝](./Qiao_Xinbao_zh.md)**、丁宁宁、程雨诗、张萌合著的论文获 AAAI 2026 录用。

## 概述

一份删除请求会指定需要移除的记录。如果目标是缩小群体间的错误率差距，或让模型更能抵御噪声，研究者还要判断哪些样本值得调整，以及调整多少。

作者把修正过头的情况称为**过度遗忘（over-unlearning）**。把损害某项指标的样本全部删除，可能降低总体准确率，使群体差距反向扩大，或丢弃原本影响很小的样本。

## 方法

该方法为每个样本分配连续权重。算法根据估计出的样本影响求解凸二次规划，再用求得的权重更新模型。

模型修正分三步进行。

1. 估计该样本对所选公平性或鲁棒性指标以及效用的影响。
2. 在效用损失上限的约束下，联合求解所有样本的权重。
3. 用求得的权重，通过影响函数或其他校正方法更新模型。

![软加权机器遗忘框架](/papers/soft-weighted/framework.webp)

## 关键启示

- **同一个样本对不同目标的作用可能相反。** 同时估计两种影响，有助于判断删除这条样本要付出什么代价。
- **连续权重允许部分修正。** 效用损失的上限约束了算法为改善目标指标可以作出的调整。
- **降低权重后，记录仍可能影响模型。** 仅凭公平性或鲁棒性有所改善，无法证明指定记录的影响已经消除。

## 结果

实验覆盖表格、图像和文本数据集，包括 Adult、Bank、Jigsaw、CelebA 以及 CIFAR 鲁棒性评估。论文报告软加权方法比硬加权方案更稳定地改善公平性或鲁棒性指标，同时降低效用损失。

留一法（leave-one-out）与影响函数分析显示，对目标指标有害的样本并不总是对效用有害。因此，“删除或保留”的二元规则对修正驱动遗忘而言过于粗糙。

## 定位

这项[机器遗忘](./Machine_Unlearning_zh.md)研究借助[影响函数](./Influence_Functions_zh.md)调整各条记录的作用。修正目标来自[可信 AI](./Trustworthy_AI_zh.md) 研究，需要在模型效用之外考察[公平性与鲁棒性](./Fairness_and_Robustness_zh.md)。针对明确的删除请求，[Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning_zh.md) 研究怎样为移除样本提供形式化保证。
