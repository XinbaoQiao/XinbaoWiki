---
type: publication
title: Decentralized Free-Support Wasserstein Barycenter
description: >-
  Interpolation-Then-Gossip combines local optimal transport with neighbor
  averaging to learn Wasserstein barycenter support locations.
tags:
  - en
  - publication
  - paper
  - iclr-2027
  - wasserstein
timestamp: '2026-08-20T00:00:00+09:00'
modified: '2026-12-27T14:25:16.631Z'
content_hash: 'sha256:4930842514f09bef76492f5d48857a4f254b0a862de19f9a706699dd016ac562'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-03-27'
name: Decentralized Free-Support Wasserstein Barycenter
summary: >-
  Interpolation-Then-Gossip combines local optimal transport with neighbor
  averaging to learn Wasserstein barycenter support locations.
occupation: Conference paper
dates: 26-30 April 2027
authors:
  - Xinbao Qiao
  - Bokai Hou
  - Peihua Mai
  - Wenqian Li
  - Wenjing Yan
  - Ying-Jun Angela Zhang
venue: ICLR 2027
location: 'San Francisco, CA, USA'
year: 2027
status: Accepted at ICLR 2027
publication_type: Conference paper
links:
  - label: ICLR 2027
    url: 'https://iclr.cc/Conferences/2027'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=F6JfzMBdJT'
  - label: Code
    url: >-
      https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter
paper_highlight:
  tldr: >-
    Fixed support grids limit how closely a Wasserstein barycenter can fit the
    geometry of the input distributions. Interpolation-Then-Gossip alternates
    local transport updates with neighbor averaging to learn the support
    locations. In experiments, it reduced both the transport objective and
    communication cost relative to the fixed-support baselines.
  image: /papers/dwb-iclr-2027/fixed-vs-free-support.webp
  image_alt: >-
    The fixed grid on the left limits where the distribution can put mass. On
    the right, the points move to follow the shape of the data.
  width: 1440
  height: 815
  figures:
    - image: /papers/dwb-iclr-2027/it-gossip-algorithm.webp
      image_alt: >-
        Algorithm 1: solve local optimal transport, interpolate the support
        updates, and exchange them with neighbors through gossip.
      width: 1440
      height: 525
    - image: /papers/dwb-iclr-2027/mnist-support-comparison.webp
      image_alt: >-
        Figure 4: MNIST digit 2 snapshots compare fixed supports of 784 and 78
        points with a free support of 78 movable points.
      width: 1440
      height: 636
    - image: /papers/dwb-iclr-2027/stationarity-gossip-regimes.webp
      image_alt: >-
        Figure 8: stationarity residuals under exact aggregation, fixed-depth
        gossip, and increasing-depth gossip on Gaussian, MNIST and point-cloud
        data.
      width: 1440
      height: 1029
research_parent: Distributed_Wasserstein_Barycenter
---
Decentralized Wasserstein barycenter solvers typically optimize weights on a fixed grid. Resolving finer geometric structure then requires more grid points and more communication. **Interpolation-Then-Gossip (ITG)** optimizes the support locations through local optimal transport and neighbor averaging. In experiments, ITG achieved lower transport objectives with less communication than the fixed-support baselines.[^manuscript]

*Authors*  **[[Xinbao_Qiao|Xinbao Qiao]]**, Bokai Hou, Peihua Mai, Wenqian Li, Wenjing Yan, Ying-Jun Angela Zhang.

## Overview

A [[Distributed_Wasserstein_Barycenter|Wasserstein barycenter]] summarizes several distributions. It minimizes the average cost of moving mass between them and the summary. For images, moving ink a short distance costs less than moving it across the frame.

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

In [[AI_and_Networks|AI and Networks]], the communication graph determines how quickly sites exchange estimates. A related study on [[Collaborative_Evaluation|collaborative evaluation]] uses a shared reference to check synthetic examples that are unfamiliar to one site.

[^manuscript]: [Paper](https://openreview.net/forum?id=F6JfzMBdJT), Figure 4 and Table 10. The paper also studies synthetic distributions, 3D point clouds and cooperative distributionally robust optimization.
[^theory]: The exact-aggregation result bounds the best iterate’s stationarity residual. Stationarity does not imply global optimality. The regularized analysis assumes exact entropic transport solves and does not cover an arbitrary finite number of Sinkhorn iterations.
