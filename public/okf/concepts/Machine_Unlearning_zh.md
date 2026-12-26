---
type: 研究专题
title: 机器遗忘
description: 一条记录撤回后，训练好的模型需要重新计算哪些部分？
tags:
  - zh
  - research
  - topic
  - 研究专题
  - machine-unlearning
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T12:02:04.268Z'
content_hash: 'sha256:af176328f21f825d4af7acaa748a2a301e5ff6fd38e5792b1296b9a156d86f79'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
language: zh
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
  document_id: 'wiki:Machine_Unlearning_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Machine_Unlearning_zh.md
---
**机器遗忘**研究怎样从已训练的模型中消除指定样本的影响。衡量遗忘效果时，可以用剩余数据从头训练的模型作参照。如果训练过程带有随机性，比较的对象还可能是两种训练方式产生的模型分布。[^unlearning]

## 删除一条记录要改动多少地方？

在可微模型中，一条记录可能影响许多参数。在[随机森林](./Random_Forest_zh.md)里，它可能改变一个分裂点，进而影响下方所有分支的预测。能复用哪些计算，取决于模型当初是怎样训练的。

## 三种更新方式

- [无 Hessian 在线认证遗忘](./Hessian_Free_Online_Certified_Unlearning_zh.md)在给定假设下为近似更新提供误差界，避免每次收到请求都显式求逆 Hessian 矩阵。
- [DynFrs](./DynFrs_zh.md) 调整随机森林的训练和更新过程。推迟部分计算能缩短删除时的等待时间，也需要核算后续预测要承担的开销。
- [软加权遗忘](./Soft_Weighted_Machine_Unlearning_zh.md)允许样本保留一部分影响，用来研究不同权重怎样改变[公平性与鲁棒性](./Fairness_and_Robustness_zh.md)。部分降低权重不能满足完整删除的要求。

## 论文

| 论文 | 会议 |
| --- | --- |
| [无 Hessian 在线认证遗忘](./Hessian_Free_Online_Certified_Unlearning_zh.md) | ICLR 2025，2025年4月24日至28日，新加坡。 |
| [DynFrs：随机森林机器遗忘高效框架](./DynFrs_zh.md) | ICLR 2025，2025年4月24日至28日，新加坡。 |
| [超越二元擦除：用于公平性与鲁棒性的软加权遗忘](./Soft_Weighted_Machine_Unlearning_zh.md) | AAAI 2026，2026年1月20日至27日，新加坡。 |

## 参见

- [认证数据删除](./Certified_Data_Removal_zh.md)
- [影响函数](./Influence_Functions_zh.md)
- [以数据为中心的机器学习](./Data_Centric_Machine_Learning_zh.md)

[^unlearning]: 机器遗忘领域的常见起点包括 Bourtoule 等人在 IEEE S&P 2021 的 “Machine Unlearning”，该文提出用分片、隔离、切片和聚合训练作为删除数据的一种实用途径。
