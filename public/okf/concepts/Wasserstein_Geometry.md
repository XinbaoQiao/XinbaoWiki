---
type: Research concept
title: Wasserstein Geometry
description: >-
  Comparison of probability distributions through transport costs, with
  applications to distribution drift and barycenter estimation.
tags:
  - en
  - research
  - concept
  - research-concept
  - wasserstein
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T05:59:32.285Z'
content_hash: 'sha256:45d32c2d7e840251b4e11f88573ae4b1f56cf7ac7e7748919aba36c9fc4274c4'
reviewed_at: '2026-12-27T05:59:55.442Z'
review_due: '2027-06-25'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-27T05:59:55.442Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Wasserstein_Geometry'
  chunking: markdown-heading-v1
source_ids:
  - src-de7219537378d237
source_path: wiki/Wasserstein_Geometry.md
---
**Wasserstein Geometry** refers to the use of optimal-transport distances and related geometric ideas to compare probability distributions. Unlike pointwise metrics, Wasserstein distances account for the cost of moving probability mass from one distribution to another, which makes them useful for reasoning about distribution shift and generated data.

## The cost of moving probability mass

Wasserstein geometry supports [synthetic-data analysis](./Synthetic_Data_and_Model_Collapse.md), [collaborative evaluation](./Collaborative_Evaluation.md), and [distributed barycenter computation](./Distributed_Wasserstein_Barycenter.md). When data are split across silos, a distributional comparison can be more informative than a single scalar accuracy score. Wasserstein-style measures provide a language for describing how generated data drift across classes, modes, or visual features.

The figure shows two probability measures on a Riemannian manifold $(\mathcal{M}, d_g)$. Moving probability mass along optimal transport paths gives a sequence of intermediate distributions. Together they trace a geodesic in Wasserstein space $(\mathcal{P}_2(\mathcal{M}), W_2)$. This construction is called McCann displacement interpolation.[^rwefm]

![McCann interpolant between measures on a Riemannian manifold and its lift in Wasserstein space](/related/rwefm/mccann-interpolant.webp)

## A common reference for separate datasets

The ICML 2026 study [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) uses information from several sites to evaluate generated examples. Research on [distributed Wasserstein barycenters](./Distributed_Wasserstein_Barycenter.md) studies the computation of a shared reference distribution when each site holds only its own observations.

## See also

- [Data Silos](./Data_Silos.md)

[^rwefm]: Figure from Haviv et al., "[When Riemann flows with Wasserstein: Generative Modeling of Probability Distributions on Manifolds](https://arxiv.org/abs/2609.25659)", arXiv:2609.25659.
