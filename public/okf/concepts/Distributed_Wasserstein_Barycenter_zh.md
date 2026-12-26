---
type: 研究概念
title: 分布式 Wasserstein 重心
description: 根据各方本地数据计算共享的 Wasserstein 参考分布。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - wasserstein
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T12:03:16.653Z'
content_hash: 'sha256:05c10111f71b039c150c60ce3ba0a4eac66baab080f2f346c960d37550820da5'
reviewed_at: '2026-12-26T12:03:23.582Z'
review_due: '2027-06-24'
language: zh
aliases:
  - 分布式 Wasserstein barycenter
  - Wasserstein barycenter
  - 分布式最优传输 barycenter
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T12:03:23.582Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Distributed_Wasserstein_Barycenter_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-0d6548913a8c228f
  - src-3157a848b3737221
source_path: wiki/Distributed_Wasserstein_Barycenter_zh.md
---
**分布式 Wasserstein 重心**是多个节点在无法直接汇集数据时共同计算的参考分布。它概括各地数据的位置和形状，计算时还要考虑节点之间能交换多少信息。[^barycenter]

## 定义

给定局部概率测度 $\mu_1,\ldots,\mu_K$，权重 $\lambda_k \geq 0$ 且 $\sum_k \lambda_k = 1$，一个 $p$-Wasserstein barycenter 可写作

$$
\nu^\star \in \arg\min_{\nu \in \mathcal{P}(\mathcal{X})}
\sum_{k=1}^{K} \lambda_k W_p^p(\nu, \mu_k).
$$

在中心化数学表述中，所有 $\mu_k$ 都可以被求解器直接访问。在分布式设置中，每个 $\mu_k$ 可能对应一个本地数据集、客户端、机构或设备。因此，研究问题还包括哪些信息需要跨网络传输、哪些信息可以被压缩，以及所得 barycenter 是否能作为有效的全局分布代理。

## 为什么要计算共同的参照？

在[合成数据筛选](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)中，一张图片在本地数据中很少见，在其他地方却可能很常见。用多个地点的分布建立参照，有助于[协作评估](./Collaborative_Evaluation_zh.md)。重心概括了各方的分布形状，通常与直接混合所有样本得到的分布不同。

## 有限通信下的节点分歧

[Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md)（ICLR 2027）固定每个支撑点的质量，允许其位置随数据分布移动。这样，有限的支撑点就能适应数据的几何结构。每次更新只与邻居交换固定轮数的信息时，论文给出了节点间差异的上界，尚不能据此保证达到驻点。

## 参见

- [AI 与网络](./AI_and_Networks_zh.md)
- [Wasserstein 几何](./Wasserstein_Geometry_zh.md)
- [分布式学习](./Distributed_Learning_zh.md)
- [协作评估](./Collaborative_Evaluation_zh.md)
- [数据孤岛](./Data_Silos_zh.md)

[^barycenter]: Agueh 和 Carlier 在 SIAM 论文 [Barycenters in the Wasserstein Space](https://epubs.siam.org/doi/10.1137/100805741) 中引入 Wasserstein 空间中的 barycenter；Cuturi 和 Doucet 的 ICML 2014 论文 [Fast Computation of Wasserstein Barycenters](https://proceedings.mlr.press/v32/cuturi14.html) 是常用计算参考。
