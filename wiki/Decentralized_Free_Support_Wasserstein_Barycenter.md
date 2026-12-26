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
modified: '2026-12-26T13:34:25.226Z'
content_hash: 'sha256:426521af57b409add6401c4da186a95b1f9aadd8da670ff5b9881389e7e0d835'
reviewed_at: '2026-12-26T13:35:40.366Z'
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
Several sites may need one reference distribution even when none can inspect the others’ data. The authors let neighboring sites exchange the positions of a small set of representative points. In their experiments the average estimate could already be useful while individual sites still disagreed.[^manuscript]

The paper by **[[Xinbao_Qiao|Xinbao Qiao]]**, Bokai Hou, Peihua Mai, Wenqian Li, Wenjing Yan, and Ying-Jun Angela Zhang was accepted at ICLR 2027.

## Overview

A Wasserstein barycenter summarizes several distributions by minimizing the cost of transporting mass between the summary and the inputs. Many decentralized solvers assign mass to a grid fixed in advance. A coarse grid can miss important shapes, while a fine grid gives every site more values to communicate.

Here each point carries the same mass and can move freely. A site uses its local optimal transport plan to calculate target positions, then exchanges these estimates with its neighbors through gossip. This is the averaging step in a majorization–minimization algorithm. Local observations and transport plans stay on site. The method gives no formal privacy guarantee.

## Key takeaways

- **The representation determines message size.** Sending a few point locations lets a network represent shapes that might require a dense fixed grid.
- **An accurate average can hide local errors.** In the experiments, extra rounds of communication often brought individual estimates closer together after the average had largely stabilized.
- **The stopping rule matters.** A fixed number of exchanges per step bounds disagreement under the stated assumptions. Proving stationarity requires stronger conditions on communication.
- **A shared distribution can guide a decision.** The authors use the barycenter as the nominal distribution in a cooperative distributionally robust optimization problem.

## Evidence and boundaries

The manuscript reports experiments on synthetic measures, image distributions, and 3D point clouds, comparing against representative fixed-support decentralized solvers. It reports lower barycenter objectives, better geometric fidelity, and substantial computation and communication savings in the tested settings, together with a cooperative distributionally robust optimization application.

For the quadratic-cost analysis with exact local transport plans, exact aggregation gives monotone descent and a best-iterate Clarke-stationarity guarantee. Fixed gossip depth instead gives topology-dependent bounds on disagreement and network-average motion, which do not establish stationarity. Under the stated compact-support and mixing assumptions, sufficiently increasing gossip depth with summable mixing errors yields vanishing disagreement and Clarke-stationary accumulation points. Stationarity does not establish global optimality. The regularized analysis assumes exact entropic subproblem solutions and does not justify a finite number of Sinkhorn iterations.

## Placement

In [[AI_and_Networks|AI and networks]], [[Distributed_Wasserstein_Barycenter|distributed barycenter computation]] asks what neighbors must exchange to estimate a common distribution. [[Wasserstein_Geometry|Wasserstein geometry]] determines which locations best represent the inputs. In [[Data_Centric_Machine_Learning|data-centric machine learning]], that reference can help sites [[Collaborative_Evaluation|evaluate unfamiliar examples together]].

## Publication

Accepted at the International Conference on Learning Representations (ICLR), 2027. [OpenReview](https://openreview.net/forum?id=F6JfzMBdJT), [GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter).

[^manuscript]: Author-provided manuscript, including the abstract, introduction, methodology, theory, experiments, and conclusion, with bibliographic metadata supplied by the author on 7 October 2026.
