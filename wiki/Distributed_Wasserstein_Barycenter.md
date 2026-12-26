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
name: Distributed Wasserstein barycenters
summary: Computing a shared Wasserstein reference distribution from locally held data.
aliases:
  - Distributed Wasserstein barycenters
  - Wasserstein barycenter
  - Distributed OT barycenter
occupation: Research concept
image: /topics/transport-reference.webp?v=66691e76f237
image_alt: 'Green circles, red triangles and blue squares connect to five gold diamonds.'
image_caption: The gold points represent a common distribution fitted to three local ones.
research_parent: AI_and_Networks
short_title: Wasserstein barycenters
show_summary: false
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

In [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|synthetic data verification]], a sample can be rare at one site and common elsewhere. A reference built from several sites can help with [[Collaborative_Evaluation|collaborative evaluation]]. A barycenter averages their distributions in transport geometry. In general it differs from the distribution obtained by pooling samples.

## Agreement under limited communication

[[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] (ICLR 2027) fixes the mass of each point and lets its location move. This choice allows a small set of points to follow the geometry of the data. With a fixed number of neighbor exchanges per update, the analysis bounds disagreement but does not guarantee stationarity.

## See also

- [[AI_and_Networks]]
- [[Wasserstein_Geometry]]
- [[Distributed_Learning]]
- [[Collaborative_Evaluation]]
- [[Data_Silos]]

[^barycenter]: Agueh and Carlier introduced Wasserstein-space barycenters in a SIAM paper, [Barycenters in the Wasserstein Space](https://epubs.siam.org/doi/10.1137/100805741). Cuturi and Doucet's ICML 2014 paper, [Fast Computation of Wasserstein Barycenters](https://proceedings.mlr.press/v32/cuturi14.html), is a standard computational reference.
