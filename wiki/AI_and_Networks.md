---
type: Research area
title: AI and Networks
description: >-
  Learning and optimization for network control, and network design for
  distributed learning and inference.
tags:
  - en
  - research
  - ai-and-networks
  - area
  - research-area
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T18:35:33.638Z'
content_hash: 'sha256:82b4a27e308b40969b976ba32859a4401be23b4192c5f0cee7e3df81d63821f6'
reviewed_at: '2026-12-26T18:35:35.097Z'
review_due: '2027-06-24'
name: AI and Networks
summary: >-
  Learning and optimization for network control, and network design for
  distributed learning and inference.
occupation: Research area
image: /topics/ai-and-networks.webp?v=58ebd4a2992f
image_alt: >-
  Three phones display circles, triangles and squares on separate screens.
  Arrows link the phones in a ring.
image_caption: Devices share updates (gold diamonds) and keep training data local.
research_parent: Research
short_title: AI and Networks
show_summary: false
---
**AI and Networks** brings together two strands of [[Xinbao_Qiao|Xinbao Qiao]]’s research. Learning algorithms help networks adapt to changes in demand. Network design determines how devices with different data and computing resources can train models and run inference together.[^sources]

## AI for Networks

Network operators make decisions with incomplete information about future demand. A prediction of traffic or channel quality can guide the allocation of scarce resources. Its value depends on the decisions it changes and the cost of a wrong prediction.

## Networks for AI

Qiao’s doctoral research at [[The_Chinese_University_of_Hong_Kong|CUHK]] spans decentralized learning, data pruning and collaborative evaluation. In [[Distributed_Learning|distributed learning]], data placement, network topology and message exchange determine the information available to each node. Model performance, communication overhead and deployment costs all influence system design.

For example, participants can compute a [[Distributed_Wasserstein_Barycenter|distributed Wasserstein barycenter]] to establish a shared reference distribution while keeping their records local. [[Collaborative_Evaluation|Collaborative evaluation]] draws on observations from multiple sites to fill gaps in local evidence.

### Communication, consensus and data coverage

In the free-support barycenter study, the average of the nodes’ estimates could already be useful while individual estimates still differed. More exchanges often improved agreement more than they improved the average. The distinction matters when each device must act on its own estimate.

The study of synthetic data considers a different consequence of communication. A broader reference can change which examples a local verifier keeps. This connects network design with [[Data_Centric_Machine_Learning|data selection]].

## Publications

| Paper | Conference |
| --- | --- |
| [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## See also

- [[Data_Silos|Data silos]]
- [[Wasserstein_Geometry|Wasserstein geometry]]

[^sources]: The topic label follows CUHK IE's [official department description](https://www.ie.cuhk.edu.hk/about-the-department/), which frames information engineering around information generation, communication, storage, and processing in real-world applications; the ICML 2026 timing in the publications table follows the [official ICML 2026 conference page](https://icml.cc/Conferences/2026).
