---
type: 研究专题
title: 机器遗忘
description: 怎样消除训练记录的影响、验证遗忘效果，并核算推迟到预测时才发生的计算开销。
tags:
  - zh
  - research
  - machine-unlearning
  - topic
  - 研究专题
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T13:35:38.617Z'
content_hash: 'sha256:ed219e30507dab7937ddce26f3f085b4c4f0cc1d2e4e5205e312bc5079d5700b'
reviewed_at: '2026-12-26T13:35:40.372Z'
review_due: '2027-06-24'
name: 机器遗忘
language: zh
summary: 怎样消除训练记录的影响、验证遗忘效果，并核算推迟到预测时才发生的计算开销。
occupation: 研究专题
image: /topics/machine-unlearning.webp?v=ab6869c13b2b
image_alt: 镊子提起一个红色三角形，它与青色节点之间的虚线逐渐淡去，周围的连线仍在。
image_caption: 机器遗忘旨在减弱指定样本对已训练模型的影响。
research_parent: Data_Centric_Machine_Learning_zh
short_title: 机器遗忘
show_summary: false
translation_of: Machine_Unlearning
---
**机器遗忘**研究如何从已经训练好的模型中消除指定样本的影响。从存储中删除一条记录，模型仍会保留训练时学到的信息。难点是找出训练过程中哪些计算需要重做。[^unlearning]

## 怎样判断遗忘是否充分？

一个自然的参照是用剩余数据从头训练的模型。如果训练带有随机性，即使从头训练两次，结果也可能不同。因此，遗忘保证有时比较的是两种训练方式产生的模型分布。[[Certified_Data_Removal|认证数据删除]]会明确这种比较所需的假设和允许的偏差。

## 计算开销发生在什么时候？

在可微模型中，一条记录可能影响许多参数。在[[Random_Forest|随机森林]]中，它可能改变一个分裂点，进而影响整棵子树。保存训练时的中间结果可以减少日后的重算，推迟更新也可能把删除请求的开销转移到下一次预测。连续收到请求时，这两部分成本都要考虑。

## 代表性研究

- [[Hessian_Free_Online_Certified_Unlearning|在线认证遗忘]]在给定假设下为近似更新提供误差界，避免每次收到请求都显式求逆 Hessian 矩阵。
- [[DynFrs]] 调整随机森林的训练流程，把部分更新推迟到预测需要相应结果时再执行。
- [[Soft_Weighted_Machine_Unlearning|软加权遗忘]]研究部分改变样本影响对[[Fairness_and_Robustness|公平性与鲁棒性]]的作用。仅削弱部分影响无法满足完整删除的要求。

## 论文

| 论文 | 会议 |
| --- | --- |
| [[Hessian_Free_Online_Certified_Unlearning|无 Hessian 在线认证遗忘]] | ICLR 2025，2025年4月24日至28日，新加坡。 |
| [[DynFrs|DynFrs：随机森林机器遗忘高效框架]] | ICLR 2025，2025年4月24日至28日，新加坡。 |
| [[Soft_Weighted_Machine_Unlearning|超越二元擦除：用于公平性与鲁棒性的软加权遗忘]] | AAAI 2026，2026年1月20日至27日，新加坡。 |

## 参见

- [[Certified_Data_Removal|认证数据删除]]
- [[Influence_Functions|影响函数]]
- [[Data_Centric_Machine_Learning|以数据为中心的机器学习]]

[^unlearning]: 机器遗忘领域的常见起点包括 Bourtoule 等人在 IEEE S&P 2021 的 “Machine Unlearning”，该文提出用分片、隔离、切片和聚合训练作为删除数据的一种实用途径。
