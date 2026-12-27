---
type: 研究概念
title: Wasserstein 几何
description: 用移动概率质量所需的代价衡量分布之间的差异。移动的距离和需要移动的数量都会影响结果。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - wasserstein
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T13:43:31.328Z'
content_hash: 'sha256:c0cbe2be296947c6c33374094c013d7708eee637ed0f1858d275d5183784f93c'
reviewed_at: '2026-12-27T13:46:48.511Z'
review_due: '2027-06-25'
language: zh
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-27T13:46:48.511Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Wasserstein_Geometry_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-de7219537378d237
source_path: wiki/Wasserstein_Geometry_zh.md
---
把两幅灰度图的亮度分别归一化，使每幅图的总亮度相同。要把第一幅图变成第二幅图，可以把亮度看作能够移动的质量。**Wasserstein 几何**用这种搬运的最小代价比较分布。同样一笔画，平移一个像素通常比移到图像另一端的代价小。

## 移动概率质量的代价

把每一代[生成样本](./Synthetic_Data_and_Model_Collapse_zh.md)的分布与同一个真实分布比较，可以跟踪模型逐渐偏离真实数据的程度。多个站点开展[协作评估](./Collaborative_Evaluation_zh.md)时，还可以计算[分布式 Wasserstein 重心](./Distributed_Wasserstein_Barycenter_zh.md)，寻找一个到各地分布的加权运输代价最小的参照。

图中的两个概率测度都定义在黎曼流形 $(\mathcal{M}, d_g)$ 上。沿最优传输路径移动概率质量，可以得到一系列中间分布。这些分布在 Wasserstein 空间 $(\mathcal{P}_2(\mathcal{M}), W_2)$ 中构成一条测地线。这种构造称为 McCann 位移插值。[^rwefm]

![黎曼底流形上测度之间的 McCann 插值及其在 Wasserstein 空间中的提升](/related/rwefm/mccann-interpolant.webp)

## 为分散的数据建立共同参照

在 ICML 2026 的[样本选择偏差与模型坍缩研究](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)中，多个站点共同提供了评估生成样本的依据。[分布式 Wasserstein 重心](./Distributed_Wasserstein_Barycenter_zh.md)研究进一步考察了各方保留本地观测时共同计算参考分布的方法。

## 参见

- [数据孤岛](./Data_Silos_zh.md)

[^rwefm]: 图来自 Haviv 等，"[When Riemann flows with Wasserstein: Generative Modeling of Probability Distributions on Manifolds](https://arxiv.org/abs/2609.25659)"，arXiv:2609.25659。
