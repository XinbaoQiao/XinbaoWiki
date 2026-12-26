---
type: Research concept
title: Distributed Wasserstein barycenters
description: Computing a shared Wasserstein reference distribution from locally held data.
tags:
  - en
  - research
  - concept
  - research-concept
  - wasserstein
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T12:03:16.654Z'
content_hash: 'sha256:4ac3e80baf609ef6a82a5b2e95952bdb4c89e2397a7829b321796f45421f1207'
reviewed_at: '2026-12-26T12:03:23.582Z'
review_due: '2027-06-24'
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
  reviewedAt: '2026-12-26T12:03:23.582Z'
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
A **distributed Wasserstein barycenter** summarizes the distributions held by several participants. Each participant has access to its own observations and messages from its neighbors. Together they estimate a reference distribution that is close to the local distributions in transport distance.[^barycenter]

## Definition

For local probability measures $\mu_1,\ldots,\mu_K$ with weights $\lambda_k \geq 0$ and $\sum_k \lambda_k = 1$, a $p$-Wasserstein barycenter can be written as

$$
\nu^\star \in \arg\min_{\nu \in \mathcal{P}(\mathcal{X})}
\sum_{k=1}^{K} \lambda_k W_p^p(\nu, \mu_k).
$$

In a centralized mathematical statement, all $\mu_k$ are available to the solver. In a distributed setting, each $\mu_k$ may correspond to a local dataset, client, institution, or device. The research question therefore includes what information needs to move across the network, how much can be compressed, and whether the resulting barycenter is useful as a global distributional proxy.

## Why compute a shared reference?

In [synthetic data verification](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md), a sample can be rare at one site and common elsewhere. A reference built from several sites can help with [collaborative evaluation](./Collaborative_Evaluation.md). A barycenter averages their distributions in transport geometry. In general it differs from the distribution obtained by pooling samples.

## Agreement under limited communication

[Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md) (ICLR 2027) fixes the mass of each point and lets its location move. This choice allows a small set of points to follow the geometry of the data. With a fixed number of neighbor exchanges per update, the analysis bounds disagreement but does not guarantee stationarity.

## See also

- [AI and Networks](./AI_and_Networks.md)
- [Wasserstein Geometry](./Wasserstein_Geometry.md)
- [Distributed Learning](./Distributed_Learning.md)
- [Collaborative Evaluation](./Collaborative_Evaluation.md)
- [Data Silos](./Data_Silos.md)

[^barycenter]: Agueh and Carlier introduced Wasserstein-space barycenters in a SIAM paper, [Barycenters in the Wasserstein Space](https://epubs.siam.org/doi/10.1137/100805741). Cuturi and Doucet's ICML 2014 paper, [Fast Computation of Wasserstein Barycenters](https://proceedings.mlr.press/v32/cuturi14.html), is a standard computational reference.
