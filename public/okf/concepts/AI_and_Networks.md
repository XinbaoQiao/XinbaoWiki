---
type: Research area
title: AI and Networks
description: >-
  AI and Networks studies machine learning for network optimization and
  communication for distributed training and inference.
tags:
  - en
  - research
  - ai-and-networks
  - area
  - research-area
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T14:25:16.616Z'
content_hash: 'sha256:ff7a220b43989c2196af40087316e61ca59193cd0dce53b4c08eae131e149fb2'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T14:25:37.748Z'
  reviewDue: '2027-06-25'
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
[Xinbao Qiao](./Xinbao_Qiao.md) studies two kinds of decisions in **AI and Networks**. Network operators allocate resources before they know the demand. Devices learning together must decide when to communicate, which neighbors to contact and what to send.[^sources]

## AI for Networks

If traffic forecasts suggest a link will soon be congested, an operator can divert some packets. The detour itself takes time. Two forecasts with similar average errors can lead to very different delays if one misses a peak and the other sends traffic on an unnecessary detour.

## Networks for AI

In [distributed learning](./Distributed_Learning.md), a device can act on its own records and the messages it receives. At [CUHK](./The_Chinese_University_of_Hong_Kong.md), [Xinbao Qiao](./Xinbao_Qiao.md) studies how much a device can learn from its neighbors in a limited number of exchanges. His doctoral work spans decentralized learning, data pruning and collaborative evaluation.

In [distributed Wasserstein barycenter estimation](./Distributed_Wasserstein_Barycenter.md), the aim is to summarize data from several sites with a single distribution. Interpolation-Then-Gossip alternates local optimal transport with averaging among neighbors to optimize support locations while keeping observations local.

### Communication, consensus and data coverage

In the free-support barycenter study, the average of the nodes’ estimates could already be useful while individual estimates still differed. More exchanges often improved agreement more than they improved the average. The distinction matters when each device must act on its own estimate.

In [collaborative evaluation](./Collaborative_Evaluation.md), the information exchanged can change [which examples enter training](./Data_Centric_Machine_Learning.md). A site may reject a locally unusual example as a generation error. Evidence that the same pattern is common elsewhere can give the filter a reason to keep it.

## Publications

| Paper | Conference |
| --- | --- |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md) | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## See also

- [Data silos](./Data_Silos.md)
- [Wasserstein geometry](./Wasserstein_Geometry.md)

[^sources]: [CUHK Department of Information Engineering](https://www.ie.cuhk.edu.hk/about-the-department/) and [ICML 2026 conference dates](https://icml.cc/Conferences/2026).
