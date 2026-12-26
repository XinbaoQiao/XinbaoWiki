---
type: Research topic
title: Fairness and Robustness
description: >-
  How to identify unequal error rates across groups and test whether a model
  remains useful when conditions change.
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-26T13:35:38.605Z'
content_hash: 'sha256:a645666e176c2d5a0934fc9dc43bf676596d30142ad77e3295a406eff536d808'
reviewed_at: '2026-12-26T13:35:40.369Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.369Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Fairness_and_Robustness'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Fairness_and_Robustness.md
---
A model can achieve high accuracy while making most of its mistakes in one group. It can also perform well on clean inputs and fail when conditions change. **Fairness** concerns the distribution and consequences of decisions across groups. **Robustness** concerns how sensitive those decisions are to specified changes.

## Who bears the cost of an error?

A missed case and a false alarm can have different consequences. Comparing each kind of error across groups makes disparities visible. The choice of groups, the reliability of their labels and the number of observations in each group all affect how well those differences can be estimated.

## Which changes can the model withstand?

A test might vary the quality of the input, introduce errors in training labels or change the mix of cases seen at deployment. Comparing each group’s performance before and after the change helps reveal whether a decline is widespread or concentrated in one group.

## Representative research

In [Beyond Binary Erasure](./Soft_Weighted_Machine_Unlearning.md), Qiao and coauthors studied how [changing training weights](./Data_Selection.md) affects group disparities, robustness and overall utility. This [data-centric approach](./Data_Centric_Machine_Learning.md) extends [machine unlearning](./Machine_Unlearning.md) to settings where an example’s influence should change by degrees.

## See also

- [Soft Weighted Machine Unlearning](./Soft_Weighted_Machine_Unlearning.md)
- [Machine Unlearning](./Machine_Unlearning.md)
- [Trustworthy AI](./Trustworthy_AI.md)
- [Influence Functions](./Influence_Functions.md)
