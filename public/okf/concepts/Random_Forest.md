---
type: Model family
title: Random Forest
description: Randomized tree ensembles and their efficient maintenance in DynFrs.
tags:
  - en
  - research
  - model
  - model-family
timestamp: '2026-05-05T19:52:29+08:00'
modified: '2026-12-26T16:36:32.713Z'
content_hash: 'sha256:222c9bf20809360a82b862eb51787928b53f012b7c2d4281d016e39a3ea60013'
reviewed_at: '2026-12-26T16:39:03.900Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T16:39:03.900Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Random_Forest'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Random_Forest.md
---
**Random Forest** refers to an ensemble of decision trees trained with randomization over samples, features, or split choices. The method is widely used because it is strong on tabular data, relatively robust, and easier to inspect than many neural models.[^breiman]

## Scope of forest updates

Deleting one record changes the statistics of the leaves it reached. A change to an earlier split can also affect the entire subtree below it. Tracking the trees that used a record limits the scope of a repair.

## Deferred updates in DynFrs

DynFrs uses lazy tags to mark affected subtrees and rebuilds them when a prediction next traverses the affected path. This approach to [machine unlearning](./Machine_Unlearning.md) shifts part of the work from deletion to prediction. For models serving requests [over a network](./AI_and_Networks.md), both latencies affect response time.

## See also

- [DynFrs](./DynFrs.md)

[^breiman]: Leo Breiman's 2001 paper "Random Forests" in Machine Learning 45(1), 5-32, is the standard reference for the model family.
