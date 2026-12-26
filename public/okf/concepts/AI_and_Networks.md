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
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T12:11:35.372Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:AI_and_Networks'
  chunking: markdown-heading-v1
source_ids:
  - src-5ffca2a581311c27
  - src-766234e11681dad2
  - src-ea6243f5808c707b
source_path: wiki/AI_and_Networks.md
---
**AI and networks** studies how learning and communication affect one another. A scheduler can use a model to allocate bandwidth as traffic changes. The same bandwidth limit determines how often devices training a model can compare their estimates.[^sources]

## AI for Networks

Network operators make decisions with incomplete information about future demand. A prediction of traffic or channel quality can guide the allocation of scarce resources. Its value depends on the decisions it changes and the cost of a wrong prediction.

## Networks for AI

In his doctoral work at [CUHK](./The_Chinese_University_of_Hong_Kong.md), [Xinbao Qiao](./Xinbao_Qiao.md) studies what participants can learn when communication is limited and each has access to different observations.

1. **[Distributed learning](./Distributed_Learning.md)** Which updates should a device send to its neighbors when every transmission costs time or energy?
2. **[Collaborative evaluation](./Collaborative_Evaluation.md)** Can one site recognize a valid example that is rare in its own records but common elsewhere?
3. **[A shared reference distribution](./Distributed_Wasserstein_Barycenter.md)** How can participants agree on representative points for their combined experience while keeping raw observations local?

## What communication buys

In the [free-support barycenter study](./Decentralized_Free_Support_Wasserstein_Barycenter.md), the average of the nodes’ estimates could already be useful while individual estimates still differed. More exchanges often improved agreement more than they improved the average. The distinction matters when each device must act on its own estimate.

The [study of synthetic data](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) considers a different consequence of communication. A broader reference can change which examples a local verifier keeps. This connects network design with [data selection](./Data_Centric_Machine_Learning.md).

## Publications

| Paper | Conference |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | ICML 2026, 6-11 July 2026, Seoul. |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md) | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco. |

## See also

- [Data silos](./Data_Silos.md)
- [Wasserstein geometry](./Wasserstein_Geometry.md)
- [Research projects](./Projects.md)

[^sources]: The topic label follows CUHK IE's [official department description](https://www.ie.cuhk.edu.hk/about-the-department/), which frames information engineering around information generation, communication, storage, and processing in real-world applications; the ICML 2026 timing in the publications table follows the [official ICML 2026 conference page](https://icml.cc/Conferences/2026).
