---
type: 研究概念
title: Wasserstein 几何
description: Wasserstein 几何用运输代价比较分布，可用于分析样本选择偏差如何加剧模型坍缩。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - wasserstein
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:06:57.943Z'
content_hash: 'sha256:ec3cb07693c733d6054af356c3fa2534374f329a7e8f38775633541ba676ec8f'
reviewed_at: '2026-12-26T12:07:08.287Z'
review_due: '2027-06-24'
language: zh
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T12:07:08.287Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Wasserstein_Geometry_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-de7219537378d237
source_path: wiki/Wasserstein_Geometry_zh.md
---
**Wasserstein 几何** 指使用最优传输距离及相关几何思想比较概率分布。与逐点指标不同，Wasserstein 距离考虑把概率质量从一个分布移动到另一个分布的代价，因此适合描述分布偏移和生成数据。

## 移动概率质量的代价

Wasserstein 几何用于 [合成数据](./Synthetic_Data_and_Model_Collapse_zh.md)分析、[协作评估](./Collaborative_Evaluation_zh.md) 与 [分布式 Wasserstein 重心](./Distributed_Wasserstein_Barycenter_zh.md) 计算。当数据被切分在多个孤岛中时，分布比较可能比单个准确率数字更有信息量。例如，样本选择偏差可能让少见的特征逐渐消失。比较每轮生成分布和参考分布的距离，有助于追踪模型坍缩的过程。

这一几何并不限于欧氏域。近期关于黎曼流形上 Wasserstein 空间生成建模的工作，用示意图说明了 McCann 位移插值如何把底流形 $(\mathcal{M}, d_g)$ 上的概率测度，连接到上方 Wasserstein 流形 $(\mathcal{P}_2(\mathcal{M}), W_2)$ 中的测地路径——这也是比较与合成分布时所依赖的传输几何。[^rwefm]

![黎曼底流形上测度之间的 McCann 插值及其在 Wasserstein 空间中的提升](/related/rwefm/mccann-interpolant.webp)

## 为分散的数据建立共同参照

ICML 2026 论文 [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) 使用协作 Wasserstein 风格信号分析低资源选择偏差下的模型坍缩。博士阶段对 [分布式 Wasserstein 重心](./Distributed_Wasserstein_Barycenter_zh.md) 的研究进一步关注计算问题：如何从多个局部测度得到共享的参考分布。Wasserstein 几何因此可用于分析数据分散、无法直接检查全局分布时的分布变化。

## 参见

- [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)
- [协作评估](./Collaborative_Evaluation_zh.md)
- [分布式 Wasserstein 重心](./Distributed_Wasserstein_Barycenter_zh.md)
- [模型坍缩](./Model_Collapse_zh.md)
- [数据孤岛](./Data_Silos_zh.md)

[^rwefm]: 图来自 Haviv 等，"[When Riemann flows with Wasserstein: Generative Modeling of Probability Distributions on Manifolds](https://arxiv.org/abs/2609.25659)"，arXiv:2609.25659。
