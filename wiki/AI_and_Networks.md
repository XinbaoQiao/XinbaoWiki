---
type: Research topic
title: AI and networks
description: >-
  How network conditions shape training and evaluation, and how predictions can
  guide network decisions.
tags:
  - en
  - research
  - topic
  - research-topic
  - ai-and-networks
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T12:11:21.746Z'
content_hash: 'sha256:73571b51b2cd2eee5d393c5562213719ade541b5f9bfaf84ad1315c3cd0a3c3f'
reviewed_at: '2026-12-26T12:11:35.372Z'
review_due: '2027-06-24'
name: AI and networks
summary: >-
  How network conditions shape training and evaluation, and how predictions can
  guide network decisions.
occupation: Research topic
image: /topics/ai-and-networks.webp?v=58ebd4a2992f
image_alt: >-
  Three phones display circles, triangles and squares on separate screens.
  Arrows link the phones in a ring.
image_caption: Devices share updates (gold diamonds) and keep training data local.
research_parent: Research
short_title: AI and networks
show_summary: false
---
**AI and networks** studies how learning and communication affect one another. A scheduler can use a model to allocate bandwidth as traffic changes. The same bandwidth limit determines how often devices training a model can compare their estimates.[^sources]

## AI for Networks

Network operators make decisions with incomplete information about future demand. A prediction of traffic or channel quality can guide the allocation of scarce resources. Its value depends on the decisions it changes and the cost of a wrong prediction.

## Networks for AI

In his doctoral work at [[The_Chinese_University_of_Hong_Kong|CUHK]], [[Xinbao_Qiao|Xinbao Qiao]] studies what participants can learn when communication is limited and each has access to different observations.

1. **[[Distributed_Learning|Distributed learning]]** Which updates should a device send to its neighbors when every transmission costs time or energy?
2. **[[Collaborative_Evaluation|Collaborative evaluation]]** Can one site recognize a valid example that is rare in its own records but common elsewhere?
3. **[[Distributed_Wasserstein_Barycenter|A shared reference distribution]]** How can participants agree on representative points for their combined experience while keeping raw observations local?

## What communication buys

In the [[Decentralized_Free_Support_Wasserstein_Barycenter|free-support barycenter study]], the average of the nodes’ estimates could already be useful while individual estimates still differed. More exchanges often improved agreement more than they improved the average. The distinction matters when each device must act on its own estimate.

The [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|study of synthetic data]] considers a different consequence of communication. A broader reference can change which examples a local verifier keeps. This connects network design with [[Data_Centric_Machine_Learning|data selection]].

## Publications

| Paper | Conference |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | ICML 2026, 6-11 July 2026, Seoul. |
| [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco. |

## See also

- [[Data_Silos|Data silos]]
- [[Wasserstein_Geometry|Wasserstein geometry]]
- [[Projects|Research projects]]

[^sources]: The topic label follows CUHK IE's [official department description](https://www.ie.cuhk.edu.hk/about-the-department/), which frames information engineering around information generation, communication, storage, and processing in real-world applications; the ICML 2026 timing in the publications table follows the [official ICML 2026 conference page](https://icml.cc/Conferences/2026).
