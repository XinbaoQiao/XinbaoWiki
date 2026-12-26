---
type: 研究专题
title: 分布式 Wasserstein 重心
description: 各方保留本地观测时，如何估计共同分布，并衡量为达成一致所需的通信代价。
tags:
  - zh
  - research
  - wasserstein
  - topic
  - 研究专题
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T13:35:38.596Z'
content_hash: 'sha256:0681580dd79968c3bc1ee4417b87779a36d9008e1506ccb3f3fff5d865a731bf'
reviewed_at: '2026-12-26T13:35:40.367Z'
review_due: '2027-06-24'
language: zh
aliases:
  - 分布式 Wasserstein barycenter
  - Wasserstein barycenter
  - 分布式最优传输 barycenter
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.367Z'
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
**分布式 Wasserstein 重心**是多个参与方共同估计的参考分布。各方分别掌握自己的观测，希望找到一个在[最优传输](./Wasserstein_Geometry_zh.md)意义下与各地分布都较接近的分布。[^barycenter]

## 共同参照保留了哪些信息？

把各地样本汇在一起，得到的是这些样本的混合分布。计算重心时，还要考虑概率质量需要移动多远。例如，两地各自在直线上观测到一个点，双方权重相等。采用平方距离时，重心集中在两点的中点。直接合并样本则会保留两端的点。

## 需要交换多少信息？

原始观测留在本地时，各方可以交换分布的摘要。难点是如何在有限的通信量内保留重要的几何特征。每个节点各自保存一份估计时，还要分开衡量两个问题。各自的估计在多大程度上代表了所有参与方？不同节点的估计彼此相差多少？

## 数学定义

给定局部分布 $\mu_1,\ldots,\mu_K$ 和总和为一的非负权重 $\lambda_k$，使加权传输代价最小的分布称为 $p$-Wasserstein 重心。

$$
\nu^\star \in \arg\min_{\nu \in \mathcal{P}(\mathcal{X})}
\sum_{k=1}^{K} \lambda_k W_p^p(\nu, \mu_k).
$$

每个权重决定相应节点的分布在目标函数中占多大比重。

## 代表性研究

乔鑫宝等人在[去中心化重心计算](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md)中固定各支撑点的质量，允许其位置随分布调整。每次更新只与邻居交换固定轮数的信息时，论文给出了节点间分歧的上界。仅凭这一上界还无法保证达到驻点。

在另一项[合成数据验证](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)研究中，研究者用共同参照开展[协作评估](./Collaborative_Evaluation_zh.md)，帮助判断在一地较少见的样本。

## 参见

- [AI 与网络](./AI_and_Networks_zh.md)
- [Wasserstein 几何](./Wasserstein_Geometry_zh.md)
- [分布式学习](./Distributed_Learning_zh.md)
- [协作评估](./Collaborative_Evaluation_zh.md)
- [数据孤岛](./Data_Silos_zh.md)

[^barycenter]: Agueh 和 Carlier 在 SIAM 论文 [Barycenters in the Wasserstein Space](https://epubs.siam.org/doi/10.1137/100805741) 中引入 Wasserstein 空间中的 barycenter；Cuturi 和 Doucet 的 ICML 2014 论文 [Fast Computation of Wasserstein Barycenters](https://proceedings.mlr.press/v32/cuturi14.html) 是常用计算参考。
