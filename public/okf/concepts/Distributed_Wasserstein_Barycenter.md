---
type: Research concept
title: Distributed Wasserstein barycenters
description: >-
  Estimation of a shared distribution from local observations and the
  communication cost of reaching consensus.
tags:
  - en
  - research
  - wasserstein
  - concept
  - research-concept
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T11:36:31.699Z'
content_hash: 'sha256:511c3fc6a0aa59f20111ce73b43ace4bdd6fe307673db90a74468f6bd1241513'
reviewed_at: '2026-12-27T11:37:02.924Z'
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
  reviewedAt: '2026-12-27T11:37:02.924Z'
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

Participants can keep observations local and exchange summaries that preserve the geometry of their distributions. Communication cost depends on the size and frequency of those exchanges. Estimation accuracy measures proximity to the target distribution. Consensus measures agreement among sites. The sites can agree closely and still miss the target.

## Mathematical definition

For distributions $\mu_1,\ldots,\mu_K$ with nonnegative weights $\lambda_k$ summing to one, a $p$-Wasserstein barycenter minimizes the weighted transport cost

$$
\nu^\star \in \arg\min_{\nu \in \mathcal{P}(\mathcal{X})}
\sum_{k=1}^{K} \lambda_k W_p^p(\nu, \mu_k).
$$

Each weight specifies how much one site contributes to the objective.

## Representative research

In decentralized barycenter computation, [Xinbao Qiao](./Xinbao_Qiao.md) and his coauthors held the mass of each support point fixed and updated its location. With a fixed number of neighbor exchanges per update, the analysis bounds disagreement. That bound alone cannot guarantee stationarity.

A separate study of synthetic data verification used a shared reference for [collaborative evaluation](./Collaborative_Evaluation.md) when a sample was uncommon at one site.

| Paper | Conference |
| --- | --- |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md) | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## See also

- [Distributed Learning](./Distributed_Learning.md)

[^barycenter]: Agueh and Carlier introduced Wasserstein-space barycenters in a SIAM paper, [Barycenters in the Wasserstein Space](https://epubs.siam.org/doi/10.1137/100805741). Cuturi and Doucet's ICML 2014 paper, [Fast Computation of Wasserstein Barycenters](https://proceedings.mlr.press/v32/cuturi14.html), is a standard computational reference.
