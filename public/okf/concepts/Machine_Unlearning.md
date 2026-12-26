---
type: Research topic
title: Machine Unlearning
description: What must a trained model recompute when a record is withdrawn?
tags:
  - en
  - research
  - topic
  - research-topic
  - machine-unlearning
timestamp: '2026-05-05T22:09:30+08:00'
modified: '2026-12-26T12:02:04.269Z'
content_hash: 'sha256:a1bb66293199a09de53c1c5ad9586a0270ea5d5f256e119a73f7a9f58cc99d2e'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T12:02:47.133Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Machine_Unlearning'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Machine_Unlearning.md
---
**Machine unlearning** aims to remove the effect of specified training examples from a model. A useful reference is the model that would have been trained on the remaining data. For a randomized training procedure, the comparison may concern the distributions of possible models.[^unlearning]

## What must change after deletion?

A record can affect many parameters in a differentiable model. In a [random forest](./Random_Forest.md), it may change a split and every prediction below that split. The training procedure determines which computations can be reused.

## Three approaches to updating a model

- [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md) bounds the error of an approximate update under stated assumptions. It avoids explicitly inverting the Hessian for each request.
- [DynFrs](./DynFrs.md) reorganizes training and updates in a random forest. Delaying work can make a deletion faster, so the cost of later predictions matters too.
- [Soft-weighted unlearning](./Soft_Weighted_Machine_Unlearning.md) lets a sample retain some influence. This makes it possible to study how different weights affect [fairness and robustness](./Fairness_and_Robustness.md). A partial reduction does not satisfy a request for complete deletion.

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
