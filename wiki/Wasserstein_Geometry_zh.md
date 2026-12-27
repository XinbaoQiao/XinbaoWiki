---
type: 研究概念
title: Wasserstein 几何
description: 利用运输代价比较概率分布，分析分布偏移并估计共同的参考分布。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - wasserstein
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T05:59:32.284Z'
content_hash: 'sha256:43d2867057c7b2778505c7d248b9c52dcb0830eeedce2a4dced01ab0c78f27e4'
reviewed_at: '2026-12-27T05:59:55.442Z'
review_due: '2027-06-25'
name: Wasserstein 几何
language: zh
summary: 利用运输代价比较概率分布，分析分布偏移并估计共同的参考分布。
occupation: 研究概念
research_parent: Distributed_Wasserstein_Barycenter_zh
show_summary: false
translation_of: Wasserstein_Geometry
---
**Wasserstein 几何** 指使用最优传输距离及相关几何思想比较概率分布。与逐点指标不同，Wasserstein 距离考虑把概率质量从一个分布移动到另一个分布的代价，因此适合描述分布偏移和生成数据。

## 移动概率质量的代价

Wasserstein 几何用于 [[Synthetic_Data_and_Model_Collapse|合成数据]]分析、[[Collaborative_Evaluation|协作评估]] 与 [[Distributed_Wasserstein_Barycenter|分布式 Wasserstein 重心]] 计算。当数据被切分在多个孤岛中时，分布比较可能比单个准确率数字更有信息量。例如，样本选择偏差可能让少见的特征逐渐消失。比较每轮生成分布和参考分布的距离，有助于追踪模型坍缩的过程。

图中的两个概率测度都定义在黎曼流形 $(\mathcal{M}, d_g)$ 上。沿最优传输路径移动概率质量，可以得到一系列中间分布。这些分布在 Wasserstein 空间 $(\mathcal{P}_2(\mathcal{M}), W_2)$ 中构成一条测地线。这种构造称为 McCann 位移插值。[^rwefm]

![黎曼底流形上测度之间的 McCann 插值及其在 Wasserstein 空间中的提升](/related/rwefm/mccann-interpolant.webp)

## 为分散的数据建立共同参照

在 ICML 2026 的[[When_Sample_Selection_Bias_Precipitates_Model_Collapse|样本选择偏差与模型坍缩研究]]中，多个站点共同提供了评估生成样本的依据。[[Distributed_Wasserstein_Barycenter|分布式 Wasserstein 重心]]研究进一步考察了各方保留本地观测时共同计算参考分布的方法。

## 参见

- [[Data_Silos|数据孤岛]]

[^rwefm]: 图来自 Haviv 等，"[When Riemann flows with Wasserstein: Generative Modeling of Probability Distributions on Manifolds](https://arxiv.org/abs/2609.25659)"，arXiv:2609.25659。
