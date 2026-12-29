---
type: publication
title: Decentralized Free-Support Wasserstein Barycenter
description: >-
  Nodes exchange support point locations with neighbors so the Wasserstein
  barycenter can capture fine detail without a dense grid.
tags:
  - en
  - publication
  - paper
  - iclr-2027
  - wasserstein
timestamp: '2026-08-20T00:00:00+09:00'
modified: '2026-12-29T08:49:35.640Z'
content_hash: 'sha256:c5cec3af738d9d69e87203b8ca2b4a1fa71071e6f19127ae6be40a7f15b70830'
reviewed_at: '2026-12-29T08:50:50.045Z'
review_due: '2027-03-29'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-29T08:50:50.045Z'
  reviewDue: '2027-03-29'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Decentralized_Free_Support_Wasserstein_Barycenter'
  chunking: markdown-heading-v1
source_ids:
  - src-3c6b6ab4b4a87fc0
  - src-4315b09c330f62fd
  - src-9bd352fd2eef9167
  - src-9c87e838427e2bfd
  - src-ea6243f5808c707b
source_path: wiki/Decentralized_Free_Support_Wasserstein_Barycenter.md
---
Decentralized Wasserstein barycenter solvers typically optimize weights on a fixed grid. Resolving finer geometric structure then requires more grid points and more communication. **Interpolation-Then-Gossip (ITG)** optimizes the support locations through local optimal transport and neighbor averaging. In experiments, ITG achieved lower transport objectives with less communication than the fixed-support baselines.[^manuscript]

*Authors*  **[Xinbao Qiao](./Xinbao_Qiao.md)**, Bokai Hou, Peihua Mai, Wenqian Li, Wenjing Yan, Ying-Jun Angela Zhang.

## Overview

A [Wasserstein barycenter](./Distributed_Wasserstein_Barycenter.md) summarizes several distributions. It minimizes the average cost of moving mass between them and the summary. For images, moving ink a short distance costs less than moving it across the frame.

A fixed grid lets sites vary the amount of mass at each pixel. A finer grid captures more detail but requires more weights to be exchanged. With **free support**, each point carries the same mass and its position can change.

## Method

In ITG, each site computes a local optimal transport plan and uses it to find new target positions for its points. Neighbors then average corresponding positions over several rounds of communication, a procedure known as gossip. The raw observations and transport plans stay local. Exchanging positions alone gives no formal privacy guarantee.

## Evidence and boundaries

In the MNIST example in Figure 4, 78 movable points traced the shape of a handwritten 2 in five rounds. At that stage the reported transport objective was 16.2% lower than for the fixed grid of 784 pixels after 5,000 rounds. This comparison concerns the quality of the estimated shape. The sites could still disagree about individual point locations.

With squared distances and exact local transport plans, the objective cannot increase under exact averaging. A fixed number of neighbor exchanges gives bounds on disagreement and movement of the network average. If exchanges increase fast enough to make the mixing errors summable, the paper proves consensus and Clarke stationarity of accumulation points under its support and connectivity assumptions.[^theory]

## Key takeaways

- **Representation and communication** Moving points can capture detail that would otherwise require a finer grid and longer messages.
- **Accuracy and consensus** A good average can hide differences between sites. Applications that use each site’s estimate separately need a measure of disagreement as well.

## Related research

In [AI and Networks](./AI_and_Networks.md), the communication graph determines how quickly sites exchange estimates. A related study on [collaborative evaluation](./Collaborative_Evaluation.md) uses a shared reference to check synthetic examples that are unfamiliar to one site.

[^manuscript]: [Paper](https://openreview.net/forum?id=F6JfzMBdJT), Figure 4 and Table 10. The paper also studies synthetic distributions, 3D point clouds and cooperative distributionally robust optimization.
[^theory]: The exact-aggregation result bounds the best iterate’s stationarity residual. Stationarity does not imply global optimality. The regularized analysis assumes exact entropic transport solves and does not cover an arbitrary finite number of Sinkhorn iterations.
