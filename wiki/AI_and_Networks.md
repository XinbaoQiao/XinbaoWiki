---
type: Research topic
title: AI and Networks
description: >-
  Xinbao Qiao’s research on AI for networks and learning under communication and
  data-access constraints.
tags:
  - en
  - research
  - topic
  - research-topic
  - ai-and-networks
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T03:54:15.037Z'
content_hash: 'sha256:f6d551571e36c88a809852647d8efb5d14a6902d1c779bb1bc0b7722dd753366'
reviewed_at: '2026-12-18T03:54:30.340Z'
review_due: '2027-06-16'
name: AI and Networks
summary: >-
  Xinbao Qiao’s research on AI for networks and learning under communication and
  data-access constraints.
occupation: Research topic
image: /topics/ai-and-networks.webp
image_caption: AI and networks topic diagram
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
| [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] | ICLR 2027 (accepted). |

[[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]], accepted at ICLR 2027, learns movable support points from data held across a network. It distinguishes the communication needed for a good shared barycenter from the communication needed for local copies to agree.

## Connection to Qiao's work

The ICML 2026 paper [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] studies collaborative verification when low-resource parties only hold fragmented local evidence. Distributed [[Distributed_Wasserstein_Barycenter|Wasserstein barycenter]] methods remain one technical route for treating a reference distribution as something computed across a network rather than assumed to exist centrally. Earlier work in [[Machine_Unlearning|machine unlearning]] reflects the same systems perspective: algorithms are evaluated not only by accuracy, but also by latency, communication, and the cost of changing data after training.

## See also

- [[Distributed_Learning]]
- [[Data_Silos]]
- [[Collaborative_Evaluation]]
- [[Distributed_Wasserstein_Barycenter]]
- [[Data_Centric_Machine_Learning|Data Centric ML]]
- [[The_Chinese_University_of_Hong_Kong]]

[^sources]: The topic label follows CUHK IE's [official department description](https://www.ie.cuhk.edu.hk/about-the-department/), which frames information engineering around information generation, communication, storage, and processing in real-world applications; the ICML 2026 timing in the publications table follows the [official ICML 2026 conference page](https://icml.cc/Conferences/2026).
