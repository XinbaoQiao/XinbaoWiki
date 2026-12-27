---
type: 研究专题
title: 机器遗忘
description: 机器遗忘更新已训练的模型，以消除指定记录的影响。用剩余数据重新训练的模型提供了检验基准。
tags:
  - zh
  - research
  - machine-unlearning
  - topic
  - 研究专题
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T14:25:16.705Z'
content_hash: 'sha256:1738243bfec6de2d7ded43cf7c297ea5d41ced9a8287f2e2c18b97562e4bd58f'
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

**删除指定记录**。在线认证遗忘方法沿训练轨迹预计算样本级修正量，并根据近似误差上界校准噪声。对于随机森林，DynFrs 通过限制每条样本参与训练的树数和按需重建子树，降低精确遗忘的计算开销。

**调整样本权重**。若目标是改善[公平性或鲁棒性](./Fairness_and_Robustness_zh.md)，可以按样本的作用提高或降低它的权重。软加权遗忘在所测任务中通常比直接删除保留了更多预测能力。权重降低后，记录仍可能影响模型。

| 论文 | 会议 |
| --- | --- |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |
| [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning_zh.md) | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |
| [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs_zh.md) | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |

## 参见

- [影响函数](./Influence_Functions_zh.md)

[^unlearning]: 机器遗忘领域的常见起点包括 Bourtoule 等人在 IEEE S&P 2021 的 “Machine Unlearning”，该文提出用分片、隔离、切片和聚合训练作为删除数据的一种实用途径。
