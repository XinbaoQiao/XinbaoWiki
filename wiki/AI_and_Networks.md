---
type: Research topic
title: AI and Networks
description: >-
  How network connectivity and communication costs affect what participants can
  learn from one another.
tags:
  - en
  - research
  - topic
  - research-topic
  - ai-and-networks
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T05:15:43.553Z'
content_hash: 'sha256:9378c070accb6b26486c5e65fac791b194d6e65c7d1de2950bdb9403807b8d2c'
reviewed_at: '2026-12-26T05:16:17.711Z'
review_due: '2027-06-24'
name: AI and Networks
summary: >-
  How network connectivity and communication costs affect what participants can
  learn from one another.
occupation: Research topic
image: /topics/ai-and-networks.webp?v=58ebd4a2992f
image_alt: >-
  Three phones display circles, triangles and squares on separate screens.
  Arrows link the phones in a ring.
image_caption: Devices share updates (gold diamonds) and keep training data local.
---
**AI and Networks** is a primary research direction of [[Xinbao_Qiao|Xinbao Qiao]]. It covers AI for Networks, Networks for AI, and learning algorithms whose behavior depends on communication, decentralization, edge devices, institutional data silos, or cross-party evaluation.[^sources]

## Introduction

Where are the data stored, what can parties exchange, and who can evaluate the model? These questions shape decentralized learning, distributed computing, data pruning, collaborative evaluation, and synthetic-data verification when data are scarce or held in separate silos. The field also studies how AI can improve networks and how networks can support AI.

## Research context

Qiao's background in communication engineering connects with his later work on [[Distributed_Learning|distributed learning]], [[Data_Silos|data silos]], [[Collaborative_Evaluation|collaborative evaluation]], [[Distributed_Wasserstein_Barycenter|distributed Wasserstein barycenters]], and data pruning for decentralized training. These problems treat communication, locality, and infrastructure as factors that shape learning.

## Current doctoral focus

At CUHK, Qiao brings [[Data_Centric_Machine_Learning|data-centric machine learning]] to these networking questions. His work considers how communication, network design, and decentralized access shape both the data a model can use and the evidence available to evaluate it.

## Publications

| Paper | Venue/status |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | ICML 2026, 6-11 July 2026, Seoul. |
| [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco. |

## Connection to Qiao's work

In [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|the ICML 2026 study]], a local verifier can reject valid examples that are rare in its own data. A reference distribution drawn from several parties gives the verifier a broader basis for comparison. The ICLR 2027 study examines how to compute that reference when only neighboring nodes can communicate. In both settings, the cost of communication affects which evidence is available for a decision.

## See also

- [[Distributed_Learning]]
- [[Data_Silos]]
- [[Collaborative_Evaluation]]
- [[Distributed_Wasserstein_Barycenter]]
- [[Data_Centric_Machine_Learning|Data Centric ML]]
- [[The_Chinese_University_of_Hong_Kong]]

[^sources]: The topic label follows CUHK IE's [official department description](https://www.ie.cuhk.edu.hk/about-the-department/), which frames information engineering around information generation, communication, storage, and processing in real-world applications; the ICML 2026 timing in the publications table follows the [official ICML 2026 conference page](https://icml.cc/Conferences/2026).
