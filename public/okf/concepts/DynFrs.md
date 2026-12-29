---
type: publication
title: 'DynFrs: An Efficient Framework for Machine Unlearning in Random Forest'
description: >-
  DynFrs can process several deletions with one branch repair while preserving
  the distribution of a forest retrained on the remaining data.
tags:
  - en
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T21:39:01+08:00'
modified: '2026-12-29T09:04:49.235Z'
content_hash: 'sha256:32977c209ec7a28f31a7c8420c787291f524f967461845df040450378dd8f00a'
reviewed_at: '2026-12-29T09:06:14.704Z'
review_due: '2027-03-29'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-29T09:06:14.704Z'
  reviewDue: '2027-03-29'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:DynFrs'
  chunking: markdown-heading-v1
source_ids:
  - src-19cdc04d387acf77
  - src-3234eea5652932e1
  - src-508cc93a8723d9eb
  - src-da17eb3884244bd3
source_path: wiki/DynFrs.md
---
Deleting a training record can change a split near the root of a decision tree and require rebuilding the entire subtree. **DynFrs** limits how many trees train on each record and combines successive edits to a subtree into one repair on demand. The updated forest has the same distribution as a forest retrained on the remaining data.

*Authors*  Shurong Wang, Zhuoyang Shen, **[Xinbao Qiao](./Xinbao_Qiao.md)**, Tongning Zhang, Meng Zhang.

![ICLR 2025 poster for DynFrs](/papers/dynfrs/poster.webp)

## Overview

A [random forest](./Random_Forest.md) combines the predictions of many trees. Each tree learns rules for splitting records into groups. Removing one record may change a split, and the new rule can send other records down a different path.

The trees also depend on random choices made during training. For **exact unlearning**, the updated forest must follow the same probability distribution as a forest trained from scratch on the remaining records. Two runs need not produce identical trees.

## Method

DynFrs assigns each example to a fixed fraction of the trees and samples candidate splits at each node. A deletion can affect only the trees that received the record.

If a split must change, the algorithm can mark that part of the tree for repair. Several changes can accumulate at the same marked node before a query reaches it. The system can then rebuild the branch once using the current data.

![DynFrs lazy-tag strategy](/papers/dynfrs/lazy-tags.webp)

## Results

With deferred rebuilding disabled, DynFrs processed sequential deletions 22 to 523 times as fast as DaRE across the reported comparisons. The authors evaluated deferred rebuilding separately in streams of insertions, deletions and queries.[^forest]

In one Higgs experiment with 25 threads, the stream contained 500,000 insertions, 500,000 deletions and one million queries. Insertions and deletions took about 0.12 milliseconds each on average. Queries took about 1.22 milliseconds because a prediction could trigger a repair.

## Key takeaways

- **Scope of local updates** Restricting which trees receive a record during training limits the work that a later deletion can trigger.
- **Deletion and prediction latency** Deferring a repair can save repeated work. Measuring only deletion time misses the cost paid by a later query.

## Related research

[Machine unlearning](./Machine_Unlearning.md) depends on how a model represents its training data. DynFrs repairs tree structures. [Online certified unlearning](./Hessian_Free_Online_Certified_Unlearning.md) estimates changes to the parameters of a differentiable model.

[^forest]: [Full paper](https://arxiv.org/abs/2410.01588), Section 5 and Table 13, scenario 2.
