---
type: publication
title: Decentralized Free-Support Wasserstein Barycenter
description: >-
  ICLR 2027 paper on learning a shared Wasserstein barycenter through local
  communication between nodes.
tags:
  - en
  - publication
  - paper
  - iclr-2027
  - wasserstein
timestamp: '2026-08-20T00:00:00+09:00'
modified: '2026-12-26T12:02:04.235Z'
content_hash: 'sha256:9f016e6f491e7bcc214d636ff86e9ca30319ddce9d8d8a9a39d879b946c78597'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-03-26'
name: Decentralized Free-Support Wasserstein Barycenter
summary: >-
  ICLR 2027 paper on learning a shared Wasserstein barycenter through local
  communication between nodes.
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
    Each node uses local optimal transport to update movable support points and
    exchanges those updates with its neighbors through gossip. This lets the
    barycenter adapt to the geometry of the inputs without pooling raw data. The
    paper distinguishes the communication needed to form a useful shared
    barycenter from that needed for nodes to agree.
  image: /papers/dwb-iclr-2027/fixed-vs-free-support.webp
  image_alt: >-
    Figure 1: fixed-support barycenters optimize weights on a prescribed grid,
    whereas free-support barycenters learn atom locations from the data
    geometry.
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
How can participants agree on a reference distribution when each sees only local data? The paper studies how to move the points that represent this distribution so that they reflect the geometry of the participants’ data.[^manuscript]

The paper by **[[Xinbao_Qiao|Xinbao Qiao]]**, Bokai Hou, Peihua Mai, Wenqian Li, Wenjing Yan, and Ying-Jun Angela Zhang was accepted at ICLR 2027.

## Overview

Many decentralized Wasserstein barycenter solvers place the barycenter on a grid chosen in advance and optimize the mass assigned to each location. A shared grid simplifies agreement between nodes, but it can limit geometric fidelity or require a large representation. The manuscript instead fixes equal atom masses and optimizes only their locations, allowing the support to move continuously.

Each node computes a local optimal-transport plan and converts it into targets for the barycenter support. Neighbor gossip combines these support-sized updates within a majorization–minimization framework. Local measures and transport plans remain at their respective nodes; this data-access boundary does not by itself provide a formal privacy guarantee.

## Key takeaways

- **Representation is part of the communication problem.** A compact, movable support can preserve distributional geometry without committing the network to a dense common grid.
- **Barycenter quality and network agreement have different time scales.** The manuscript reports that a useful network-average barycenter can emerge with shallow gossip, while further communication mainly improves agreement between local copies.
- **Communication budgets change the guarantee.** Fixed-depth gossip controls disagreement and average motion; stronger stationarity conclusions require additional conditions and increasing communication.
- **Shared geometric references can support decisions beyond averaging.** The work evaluates barycenters as nominal distributions for cooperative distributionally robust optimization.

## Evidence and boundaries

The manuscript reports experiments on synthetic measures, image distributions, and 3D point clouds, comparing against representative fixed-support decentralized solvers. It reports lower barycenter objectives, better geometric fidelity, and substantial computation and communication savings in the tested settings, together with a cooperative distributionally robust optimization application.

For the quadratic-cost analysis with exact local transport plans, exact aggregation gives monotone descent and a best-iterate Clarke-stationarity guarantee. Fixed gossip depth instead gives topology-dependent bounds on disagreement and network-average motion, which do not establish stationarity. Under the stated compact-support and mixing assumptions, sufficiently increasing gossip depth with summable mixing errors yields vanishing disagreement and Clarke-stationary accumulation points. Stationarity does not establish global optimality. The regularized analysis assumes exact entropic subproblem solutions and does not justify a finite number of Sinkhorn iterations.

## Placement

The paper connects [[AI_and_Networks]], [[Distributed_Wasserstein_Barycenter]], [[Wasserstein_Geometry]], and [[Data_Centric_Machine_Learning]]. It extends Qiao's work on collaborative distributional references from using such references for evaluation to computing them under decentralized access and communication constraints.

## Publication

Accepted at the International Conference on Learning Representations (ICLR), 2027. [OpenReview](https://openreview.net/forum?id=F6JfzMBdJT), [GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter).

[^manuscript]: Author-provided manuscript, including the abstract, introduction, methodology, theory, experiments, and conclusion, with bibliographic metadata supplied by the author on 7 October 2026.
