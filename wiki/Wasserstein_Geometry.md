---
type: Research concept
title: Wasserstein Geometry
description: >-
  Wasserstein distance compares distributions through the cost of moving
  probability mass, accounting for how much moves and how far.
tags:
  - en
  - research
  - concept
  - research-concept
  - wasserstein
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T13:43:31.329Z'
content_hash: 'sha256:c70144d43470c238edd29bf467b34cdc0ba318dd819ed7db1e84eac369b4e833'
reviewed_at: '2026-12-27T13:46:48.511Z'
review_due: '2027-06-25'
name: Wasserstein Geometry
summary: >-
  Wasserstein distance compares distributions through the cost of moving
  probability mass, accounting for how much moves and how far.
occupation: Research concept
research_parent: Distributed_Wasserstein_Barycenter
show_summary: false
---
Imagine two grayscale images normalized to have the same total brightness. Treat the brightness at each pixel as mass that can move. **Wasserstein geometry** compares distributions through the least cost of transporting that mass. Shifting a stroke by one pixel generally costs less than moving it across the image.

## The cost of moving probability mass

Comparing successive generations of [[Synthetic_Data_and_Model_Collapse|synthetic data]] with the same real distribution tracks how far the generator drifts. For [[Collaborative_Evaluation|collaborative evaluation]], sites can estimate a [[Distributed_Wasserstein_Barycenter|distributed Wasserstein barycenter]], a reference distribution that minimizes the weighted transport cost to the sites’ distributions.

The figure shows two probability measures on a Riemannian manifold $(\mathcal{M}, d_g)$. Moving probability mass along optimal transport paths gives a sequence of intermediate distributions. Together they trace a geodesic in Wasserstein space $(\mathcal{P}_2(\mathcal{M}), W_2)$. This construction is called McCann displacement interpolation.[^rwefm]

![McCann interpolant between measures on a Riemannian manifold and its lift in Wasserstein space](/related/rwefm/mccann-interpolant.webp)

## A common reference for separate datasets

The ICML 2026 study [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] uses information from several sites to evaluate generated examples. Research on [[Distributed_Wasserstein_Barycenter|distributed Wasserstein barycenters]] studies the computation of a shared reference distribution when each site holds only its own observations.

## See also

- [[Data_Silos]]

[^rwefm]: Figure from Haviv et al., "[When Riemann flows with Wasserstein: Generative Modeling of Probability Distributions on Manifolds](https://arxiv.org/abs/2609.25659)", arXiv:2609.25659.
