---
type: 研究概念
title: 分布式 Wasserstein 重心
description: 各站点保留本地观测，通过交换估计结果，寻找一个到各地分布的加权运输代价最小的共同分布。
tags:
  - zh
  - research
  - wasserstein
  - concept
  - 研究概念
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T14:25:16.634Z'
content_hash: 'sha256:2da632376ee74602674430055986e65d41d92336a1cd7bdbaffbc513f47c3a2b'
reviewed_at: '2026-12-27T14:25:37.748Z'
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
  reviewedAt: '2026-12-27T14:25:37.748Z'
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

各站点可以用少量代表点描述自己的估计，再与相邻站点交换这些点的位置。点越多、交换越频繁，通信开销通常越大。评价结果时要分清两件事。各站点能否得到相近的结果，关系到它们能否协同行动。即使它们完全一致，也可能一起偏离目标。

## 数学定义

给定局部分布 $\mu_1,\ldots,\mu_K$ 和总和为一的非负权重 $\lambda_k$，使加权传输代价最小的分布称为 $p$-Wasserstein 重心。

$$
\nu^\star \in \arg\min_{\nu \in \mathcal{P}(\mathcal{X})}
\sum_{k=1}^{K} \lambda_k W_p^p(\nu, \mu_k).
$$

每个权重决定相应节点的分布在目标函数中占多大比重。

## 代表性研究

[乔鑫宝](./Qiao_Xinbao_zh.md)等人提出去中心化自由支撑重心算法 ITG，固定支撑点质量，通过本地最优传输和邻居平均更新位置。对于每次迭代通信轮数固定的情形，论文给出了节点间分歧的上界。该上界本身不保证算法收敛到驻点。

在另一项合成数据验证研究中，研究者用共同参照开展[协作评估](./Collaborative_Evaluation_zh.md)，帮助判断在一地较少见的样本。

| 论文 | 会议 |
| --- | --- |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |

## 参见

- [分布式学习](./Distributed_Learning_zh.md)

[^barycenter]: Agueh 和 Carlier 在 SIAM 论文 [Barycenters in the Wasserstein Space](https://epubs.siam.org/doi/10.1137/100805741) 中引入 Wasserstein 空间中的 barycenter；Cuturi 和 Doucet 的 ICML 2014 论文 [Fast Computation of Wasserstein Barycenters](https://proceedings.mlr.press/v32/cuturi14.html) 是常用计算参考。
