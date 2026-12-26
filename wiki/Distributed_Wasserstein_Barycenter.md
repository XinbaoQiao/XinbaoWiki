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
name: Distributed Wasserstein barycenters
summary: >-
  How sites with separate observations estimate a common distribution and
  measure the cost of reaching agreement.
aliases:
  - Distributed Wasserstein barycenters
  - Wasserstein barycenter
  - Distributed OT barycenter
occupation: Research topic
image: /topics/transport-reference.webp?v=66691e76f237
image_alt: 'Green circles, red triangles and blue squares connect to five gold diamonds.'
image_caption: The gold points represent a common distribution fitted to three local ones.
research_parent: AI_and_Networks
short_title: Distributed barycenters
show_summary: false
---
A **distributed Wasserstein barycenter** is a common reference distribution estimated by several participants. Each holds its own observations. The participants seek a distribution that is close to all the local ones in the sense of [[Wasserstein_Geometry|optimal transport]].[^barycenter]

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

In [[Decentralized_Free_Support_Wasserstein_Barycenter|decentralized barycenter computation]], Qiao and coauthors held the mass of each support point fixed and updated its location. With a fixed number of neighbor exchanges per update, the analysis bounds disagreement. That bound alone cannot guarantee stationarity.

A separate [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|study of synthetic data verification]] used a shared reference for [[Collaborative_Evaluation|collaborative evaluation]] when a sample was uncommon at one site.

## See also

- [[AI_and_Networks]]
- [[Wasserstein_Geometry]]
- [[Distributed_Learning]]
- [[Collaborative_Evaluation]]
- [[Data_Silos]]

[^barycenter]: Agueh and Carlier introduced Wasserstein-space barycenters in a SIAM paper, [Barycenters in the Wasserstein Space](https://epubs.siam.org/doi/10.1137/100805741). Cuturi and Doucet's ICML 2014 paper, [Fast Computation of Wasserstein Barycenters](https://proceedings.mlr.press/v32/cuturi14.html), is a standard computational reference.
