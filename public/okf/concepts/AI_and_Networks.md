---
type: Research area
title: AI and Networks
description: >-
  Learning helps networks anticipate demand. Network capacity in turn limits
  what devices can learn from each other.
tags:
  - en
  - research
  - ai-and-networks
  - area
  - research-area
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-29T18:52:48.929Z'
content_hash: 'sha256:e5234d24775c8a264a3bb0e2c8185c89536006d0a4d14ff047469d1df4d60004'
reviewed_at: '2026-12-29T18:53:22.421Z'
review_due: '2027-06-27'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-29T18:53:22.421Z'
  reviewDue: '2027-06-27'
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
A network carries the observations that devices use to learn. What they learn can, in turn, change how the network carries the next observation. In **AI and Networks**, [Xinbao Qiao](./Xinbao_Qiao.md) studies both directions of this relationship. One way to judge a network is to ask whose observations can influence a shared decision. Even a device at the edge of the network that connects only occasionally may hold the observation that changes what everyone else should do.[^sources]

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
