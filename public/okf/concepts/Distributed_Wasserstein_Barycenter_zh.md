---
type: 研究概念
title: 分布式 Wasserstein 重心
description: 基于局部观测的共同分布估计与节点达成一致所需的通信开销。
tags:
  - zh
  - research
  - wasserstein
  - concept
  - 研究概念
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T11:36:31.698Z'
content_hash: 'sha256:be4d644541b4eea9f5506d3d1b97a36350ed95f4b575a2fb6839f0be04454c69'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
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
  reviewedAt: '2026-12-27T11:37:02.924Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Distributed_Wasserstein_Barycenter_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-0d6548913a8c228f
  - src-3157a848b3737221
  - src-766234e11681dad2
  - src-ea6243f5808c707b
source_path: wiki/Distributed_Wasserstein_Barycenter_zh.md
---
**分布式 Wasserstein 重心**是多个参与方共同估计的参考分布。各方分别掌握自己的观测，希望找到一个在[最优传输](./Wasserstein_Geometry_zh.md)意义下与各地分布都较接近的分布。[^barycenter]

## 参考分布的几何特征

把各地样本汇在一起，得到的是这些样本的混合分布。计算重心时，还要考虑概率质量需要移动多远。例如，两地各自在直线上观测到一个点，双方权重相等。采用平方距离时，重心集中在两点的中点。直接合并样本则会保留两端的点。

## 通信开销与节点一致性

原始观测留在本地时，各方可以交换保留分布几何特征的摘要。通信开销取决于摘要的大小和交换次数。估计精度衡量结果与目标分布的接近程度，节点一致性衡量各方估计之间的差异。各方可能得出相近的结果，却共同偏离目标。

## 数学定义

给定局部分布 $\mu_1,\ldots,\mu_K$ 和总和为一的非负权重 $\lambda_k$，使加权传输代价最小的分布称为 $p$-Wasserstein 重心。

$$
\nu^\star \in \arg\min_{\nu \in \mathcal{P}(\mathcal{X})}
\sum_{k=1}^{K} \lambda_k W_p^p(\nu, \mu_k).
$$

每个权重决定相应节点的分布在目标函数中占多大比重。

## 代表性研究

[乔鑫宝](./Qiao_Xinbao_zh.md)等人在去中心化重心计算中固定各支撑点的质量，允许其位置随分布调整。每次更新只与邻居交换固定轮数的信息时，论文给出了节点间分歧的上界。仅凭这一上界还无法保证达到驻点。

在另一项合成数据验证研究中，研究者用共同参照开展[协作评估](./Collaborative_Evaluation_zh.md)，帮助判断在一地较少见的样本。

| 论文 | 会议 |
| --- | --- |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |

## 参见

- [分布式学习](./Distributed_Learning_zh.md)

[^barycenter]: Agueh 和 Carlier 在 SIAM 论文 [Barycenters in the Wasserstein Space](https://epubs.siam.org/doi/10.1137/100805741) 中引入 Wasserstein 空间中的 barycenter；Cuturi 和 Doucet 的 ICML 2014 论文 [Fast Computation of Wasserstein Barycenters](https://proceedings.mlr.press/v32/cuturi14.html) 是常用计算参考。
