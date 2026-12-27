---
type: Research concept
title: Distributed Wasserstein barycenters
description: >-
  Each site keeps its observations local. Together the sites seek a distribution
  that minimizes the weighted cost of transporting mass to their local
  distributions.
tags:
  - en
  - research
  - wasserstein
  - concept
  - research-concept
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T14:25:16.635Z'
content_hash: 'sha256:6e499c4b416473a48daf449814b958f23d85297387676fd2a9355551d128021f'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
language: en
aliases:
  - Distributed Wasserstein barycenters
  - Wasserstein barycenter
  - Distributed OT barycenter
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
  document_id: 'wiki:Distributed_Wasserstein_Barycenter'
  chunking: markdown-heading-v1
source_ids:
  - src-0d6548913a8c228f
  - src-3157a848b3737221
  - src-766234e11681dad2
  - src-ea6243f5808c707b
source_path: wiki/Distributed_Wasserstein_Barycenter.md
---
A **distributed Wasserstein barycenter** is a common reference distribution estimated by several participants. Each holds its own observations. The participants seek a distribution that is close to all the local ones in the sense of [optimal transport](./Wasserstein_Geometry.md).[^barycenter]

## Geometry of the reference distribution

Pooling observations preserves the mixture of the local samples. A barycenter instead accounts for the distance over which probability mass must move. For example, if two equally weighted sites each observe a single point on a line, their squared-distance barycenter lies at the midpoint. Pooling the observations leaves a point at each end.

## Communication cost and consensus

Sites can represent an estimate with a small set of points and send their positions to neighbors. More points or more frequent exchanges typically cost more to communicate. Agreement tells us whether sites can act on similar estimates. Accuracy requires a separate check because all sites can agree on a poor estimate.

## Mathematical definition

For distributions $\mu_1,\ldots,\mu_K$ with nonnegative weights $\lambda_k$ summing to one, a $p$-Wasserstein barycenter minimizes the weighted transport cost

$$
\nu^\star \in \arg\min_{\nu \in \mathcal{P}(\mathcal{X})}
\sum_{k=1}^{K} \lambda_k W_p^p(\nu, \mu_k).
$$

Each weight specifies how much one site contributes to the objective.

## Representative research

[Xinbao Qiao](./Xinbao_Qiao.md) and colleagues proposed Interpolation-Then-Gossip for decentralized free-support barycenters. The algorithm fixes the masses and updates point locations using local optimal transport and neighbor averaging. For a fixed number of communication rounds per iteration, the authors bound disagreement among nodes. This bound alone does not establish convergence to a stationary point.

A separate study of synthetic data verification used a shared reference for [collaborative evaluation](./Collaborative_Evaluation.md) when a sample was uncommon at one site.

| Paper | Conference |
| --- | --- |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md) | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## See also

- [Distributed Learning](./Distributed_Learning.md)

[^barycenter]: Agueh and Carlier introduced Wasserstein-space barycenters in a SIAM paper, [Barycenters in the Wasserstein Space](https://epubs.siam.org/doi/10.1137/100805741). Cuturi and Doucet's ICML 2014 paper, [Fast Computation of Wasserstein Barycenters](https://proceedings.mlr.press/v32/cuturi14.html), is a standard computational reference.
