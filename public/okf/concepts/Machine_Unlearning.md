---
type: Research topic
title: Machine Unlearning
description: >-
  How to remove the effect of training records, verify the result and account
  for work deferred to later predictions.
tags:
  - en
  - research
  - machine-unlearning
  - topic
  - research-topic
timestamp: '2026-05-05T22:09:30+08:00'
modified: '2026-12-26T13:35:38.618Z'
content_hash: 'sha256:ce837f4c6531d3f97d23bf09a07e0d63cda0a6468412232005f642d69708ef09'
reviewed_at: '2026-12-26T13:35:40.372Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.372Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Machine_Unlearning'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Machine_Unlearning.md
---
**Machine unlearning** studies how to remove the effects of selected training examples from a model. Deleting a record from storage leaves the model it helped train unchanged. The challenge is to identify which parts of the training process need to be revisited.[^unlearning]

## What should count as removal?

A natural reference is a model trained from scratch on the remaining data. If training is randomized, even two fresh runs can differ. An unlearning guarantee may therefore compare distributions of possible models. [Certified removal](./Certified_Data_Removal.md) specifies the assumptions and tolerance of that comparison.

## When does the work take place?

A record can affect many parameters in a differentiable model. In a [random forest](./Random_Forest.md), it may change a split and alter the entire subtree. Storing intermediate results can save computation later. Deferring an update can also shift work from a deletion request to the next prediction. Both costs matter when requests arrive repeatedly.

## Representative research

- [Online certified unlearning](./Hessian_Free_Online_Certified_Unlearning.md) bounds the error of an approximate update under stated assumptions without explicitly inverting the Hessian for each request.
- [DynFrs](./DynFrs.md) reorganizes how random forests are trained and postpones some updates until a prediction needs them.
- [Soft-weighted unlearning](./Soft_Weighted_Machine_Unlearning.md) studies partial changes in influence for [fairness and robustness](./Fairness_and_Robustness.md). A partial reduction does not satisfy a request for full removal.

## Publications

| Paper | Conference |
| --- | --- |
| [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md) | ICLR 2025, 24-28 April 2025, Singapore. |
| [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md) | ICLR 2025, 24-28 April 2025, Singapore. |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md) | AAAI 2026, 20-27 January 2026, Singapore. |

## See also

- [Certified data removal](./Certified_Data_Removal.md)
- [Influence functions](./Influence_Functions.md)
- [Data-centric machine learning](./Data_Centric_Machine_Learning.md)

[^unlearning]: A widely cited formulation is Bourtoule et al., "Machine Unlearning", IEEE Symposium on Security and Privacy 2021, which introduced SISA-style sharded, isolated, sliced, and aggregated training as a practical route to deletion.
