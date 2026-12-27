---
type: Research topic
title: Distributed Learning
description: >-
  Devices train together by exchanging updates through a server or directly with
  neighbors. The network determines when each update reaches other devices.
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-06T06:22:22+08:00'
modified: '2026-12-27T14:25:16.633Z'
content_hash: 'sha256:a5ce4484268d49ed78232bb67889b29fbe4295b65e8e249bbab41bfeb9949b91'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
name: Distributed Learning
summary: >-
  Devices train together by exchanging updates through a server or directly with
  neighbors. The network determines when each update reaches other devices.
occupation: Research topic
image: /topics/distributed-learning.webp?v=7c257b8025a1
image_alt: Laptops on five islands exchange messages across dashed lines.
image_caption: Each participant computes locally and sends updates to its neighbors.
research_parent: AI_and_Networks
short_title: Distributed learning
show_summary: false
---
**Distributed learning** divides the work of training a model among devices or institutions. A hospital might contribute an update computed from its own records. A cluster might divide a large training run among processors. In both cases, each participant needs information that other participants hold.

## Network topology and coordination

In a common federated setup, a server collects local updates and sends an aggregate back to participants.[^fed] In a decentralized network, each device exchanges messages with its neighbors. A change at a distant site may take several rounds to reach it.

## Agreement among nodes

If everyone will use one shared model, the quality of that model matters. If each device acts on its own estimate, an accurate network average can conceal large local errors. The distinction affects how often devices need to communicate and how much information each message should carry.

## Representative research

[[Xinbao_Qiao|Xinbao Qiao]] and colleagues developed ITG to compute a [[Distributed_Wasserstein_Barycenter|distributed Wasserstein barycenter]] using local optimal transport and neighbor averaging. Their analysis distinguishes the quality of the network average from agreement among nodes. In [[Collaborative_Evaluation|collaborative evaluation]], disagreement matters when each site uses its local estimate as a reference.

| Paper | Conference |
| --- | --- |
| [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |

## See also

- [[Data_Silos]]

[^fed]: McMahan et al., "Communication-Efficient Learning of Deep Networks from Decentralized Data", AISTATS 2017, is a standard reference point for federated learning and communication-efficient decentralized optimization.
