---
type: 研究概念
title: 认证数据删除
description: 机器遗忘中的数据删除保证。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - machine-unlearning
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T12:02:04.217Z'
content_hash: 'sha256:31165db2fecac45da6df11903cd40446c33953ae7c65fe3cc3075089936315c2'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
language: zh
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T12:02:47.133Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Certified_Data_Removal_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Certified_Data_Removal_zh.md
---
**认证数据删除** 指机器学习方法对“删除某些数据后模型应如何变化”给出明确可检验保证。在 [机器遗忘](./Machine_Unlearning_zh.md) 中，认证保证约束更新后的模型与去除相应数据后重新训练所得模型之间的差距。[^certified]

## 删除保证以什么为参照

“认证”并不意味着模型整体安全或公平，而是指方法陈述了一个可度量的删除标准，例如参数、损失、预测或分布在删除前后的差异。

## 在线删除如何避免计算完整 Hessian 矩阵

乔鑫宝的 Hessian-free 工作围绕在线更新约束下的认证删除展开。论文避免显式 Hessian 求逆，这一点对已部署系统很重要，因为精确二阶操作可能昂贵且不稳定。认证数据删除也涉及 [AI 与网络](./AI_and_Networks_zh.md) 中的系统问题：如何在可接受的计算成本和延迟下提供删除保证。

## 参见

- [机器遗忘](./Machine_Unlearning_zh.md)
- [无 Hessian 在线认证遗忘](./Hessian_Free_Online_Certified_Unlearning_zh.md)
- [影响函数](./Influence_Functions_zh.md)
- [可信 AI](./Trustworthy_AI_zh.md)

[^certified]: Guo 等人在 ICML 2020 的 “Certified Data Removal from Machine Learning Models” 是将删除视为认证式近似重新训练的代表性参考之一。
