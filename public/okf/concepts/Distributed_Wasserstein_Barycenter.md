---
type: Research topic
title: Distributed Wasserstein barycenters
description: >-
  How sites with separate observations estimate a common distribution and
  measure the cost of reaching agreement.
tags:
  - en
  - research
  - wasserstein
  - topic
  - research-topic
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T13:35:38.597Z'
content_hash: 'sha256:ce585bc8539a4b21a13b08ce33d4294b344fbbafcc56176467303e1b2341934b'
reviewed_at: '2026-12-26T13:35:40.367Z'
review_due: '2027-06-24'
language: en
aliases:
  - Distributed Wasserstein barycenters
  - Wasserstein barycenter
  - Distributed OT barycenter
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
  document_id: 'wiki:Distributed_Wasserstein_Barycenter'
  chunking: markdown-heading-v1
source_ids:
  - src-0d6548913a8c228f
  - src-3157a848b3737221
source_path: wiki/Distributed_Wasserstein_Barycenter.md
---
A **distributed Wasserstein barycenter** is a common reference distribution estimated by several participants. Each holds its own observations. The participants seek a distribution that is close to all the local ones in the sense of [optimal transport](./Wasserstein_Geometry.md).[^barycenter]

## What should the reference preserve?

Pooling observations preserves the mixture of the local samples. A barycenter instead accounts for the distance over which probability mass must move. For example, if two equally weighted sites each observe a single point on a line, their squared-distance barycenter lies at the midpoint. Pooling the observations leaves a point at each end.

## How much communication is enough?

Participants can exchange summaries when the original observations must stay local. A useful summary has to capture the relevant geometry within a communication budget. Two checks matter when each site keeps its own estimate. How well does it represent the local distributions taken together? How different are the estimates across sites?

## Mathematical definition

For distributions $\mu_1,\ldots,\mu_K$ with nonnegative weights $\lambda_k$ summing to one, a $p$-Wasserstein barycenter minimizes the weighted transport cost

$$
\nu^\star \in \arg\min_{\nu \in \mathcal{P}(\mathcal{X})}
\sum_{k=1}^{K} \lambda_k W_p^p(\nu, \mu_k).
$$

Each weight specifies how much one site contributes to the objective.

## Representative research

In [decentralized barycenter computation](./Decentralized_Free_Support_Wasserstein_Barycenter.md), Qiao and coauthors held the mass of each support point fixed and updated its location. With a fixed number of neighbor exchanges per update, the analysis bounds disagreement. That bound alone cannot guarantee stationarity.

A separate [study of synthetic data verification](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) used a shared reference for [collaborative evaluation](./Collaborative_Evaluation.md) when a sample was uncommon at one site.

## See also

- [AI and Networks](./AI_and_Networks.md)
- [Wasserstein Geometry](./Wasserstein_Geometry.md)
- [Distributed Learning](./Distributed_Learning.md)
- [Collaborative Evaluation](./Collaborative_Evaluation.md)
- [Data Silos](./Data_Silos.md)

[^barycenter]: Agueh and Carlier introduced Wasserstein-space barycenters in a SIAM paper, [Barycenters in the Wasserstein Space](https://epubs.siam.org/doi/10.1137/100805741). Cuturi and Doucet's ICML 2014 paper, [Fast Computation of Wasserstein Barycenters](https://proceedings.mlr.press/v32/cuturi14.html), is a standard computational reference.
