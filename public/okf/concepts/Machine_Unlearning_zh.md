---
type: 研究专题
title: 机器遗忘
description: 训练记录影响的消除、遗忘效果的验证与模型更新的计算成本。
tags:
  - zh
  - research
  - machine-unlearning
  - topic
  - 研究专题
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T20:18:55.561Z'
content_hash: 'sha256:f92009f99520f15662a494e75610e3e26cbe54f10a260ee3e74dabada6d1e494'
reviewed_at: '2026-12-26T20:20:48.972Z'
review_due: '2027-06-24'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T20:20:48.972Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Machine_Unlearning_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-508cc93a8723d9eb
  - src-998b6c4324199ad3
source_path: wiki/Machine_Unlearning_zh.md
---
**机器遗忘**研究如何从已经训练好的模型中消除指定样本的影响。从存储中删除一条记录，模型仍会保留训练时学到的信息。难点是找出训练过程中哪些计算需要重做。[^unlearning]

## 遗忘效果的判定标准

一个自然的参照是用剩余数据从头训练的模型。如果训练带有随机性，即使从头训练两次，结果也可能不同。因此，遗忘保证有时比较的是两种训练方式产生的模型分布。[认证数据删除](./Certified_Data_Removal_zh.md)会明确这种比较所需的假设和允许的偏差。

## 训练与删除的计算开销

在可微模型中，一条记录可能影响许多参数。在[随机森林](./Random_Forest_zh.md)中，它可能改变一个分裂点，进而影响整棵子树。保存训练时的中间结果可以减少日后的重算，推迟更新也可能把删除请求的开销转移到下一次预测。连续收到请求时，这两部分成本都要考虑。

## 代表性研究

**删除指定记录**。在线认证遗忘利用训练轨迹预先计算参数修正量。DynFrs 则限制一条记录在随机森林中影响的树的数量，按需重建受影响的分支。

**调整模型行为**。软加权遗忘通过调节每条样本的贡献，改善模型的[公平性或鲁棒性](./Fairness_and_Robustness_zh.md)。降低一条记录的权重后，它仍可能影响模型。

| 论文 | 会议 |
| --- | --- |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |
| [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning_zh.md) | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |
| [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs_zh.md) | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |

## 参见

- [影响函数](./Influence_Functions_zh.md)

[^unlearning]: 机器遗忘领域的常见起点包括 Bourtoule 等人在 IEEE S&P 2021 的 “Machine Unlearning”，该文提出用分片、隔离、切片和聚合训练作为删除数据的一种实用途径。
