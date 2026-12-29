---
type: publication
title: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
description: >-
  Reweighting examples can narrow error gaps between groups while preserving
  information that outright deletion would discard.
tags:
  - en
  - publication
  - paper
  - accepted
  - aaai-2026
  - machine-unlearning
timestamp: '2026-05-05T21:39:01+08:00'
modified: '2026-12-29T09:04:49.345Z'
content_hash: 'sha256:e12849c0ebc9d254fd8d54cf5cdf2954cce462fa7effabcd06fa6e43989bf678'
reviewed_at: '2026-12-29T09:06:14.704Z'
review_due: '2027-12-29'
language: en
lifecycle:
  status: confirmed
  confidence: 0.95
  review: on venue/status change
  retention: long-lived semantic memory
  reviewedAt: '2026-12-29T09:06:14.704Z'
  reviewDue: '2027-12-29'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Soft_Weighted_Machine_Unlearning'
  chunking: markdown-heading-v1
source_ids:
  - src-0642a11373a83c47
  - src-53e1199f272a4df4
  - src-998b6c4324199ad3
  - src-a78d76c8d4e4ee84
source_path: wiki/Soft_Weighted_Machine_Unlearning.md
---
A training example can improve accuracy while widening disparities in error rates across groups. Removing it entirely sacrifices useful information. **Soft-weighted unlearning** replaces binary removal decisions with continuous sample weights, optimized through a convex quadratic program for fairness or adversarial robustness subject to a bound on estimated utility loss.

*Authors*  **[Xinbao Qiao](./Xinbao_Qiao.md)**, Ningning Ding, Yushi Cheng, Meng Zhang.

## Overview

A request to delete a record identifies the data to remove. To narrow an error gap, researchers must decide which examples to change and by how much. Removing every example that widens the gap can reduce accuracy or even reverse the disparity. The authors call this **over-unlearning**.

## Method

The authors estimate the effect of changing each example’s weight on a target metric and on predictive utility. A convex quadratic program chooses the weights together, subject to a limit on estimated utility loss. It can increase some weights and decrease others. An update based on [influence functions](./Influence_Functions.md) or another correction method then changes the model.

![Soft-weighted unlearning framework](/papers/soft-weighted/framework.webp)

## Results

In the Adult income prediction experiment, the authors removed one record at a time to measure its effects. Some removals improved fairness at the expense of accuracy. Others improved both. Treating all of these records alike discarded useful information.[^study]

Across the tabular, image and text tasks tested, soft weighting often improved fairness or adversarial robustness with less loss of utility than the corresponding keep-or-remove rule.

## Key takeaways

- **Utility constraints on reweighting** The optimization limits estimated utility loss. The actual change in accuracy still needs to be measured on held-out data.
- **Model correction and deletion** A smaller error gap can be valuable even if every example still contributes to the model. It cannot certify that a particular record has been forgotten.

## Related research

This work connects [sample weighting](./Data_Selection.md) with [fairness and robustness](./Fairness_and_Robustness.md). [Certified unlearning](./Hessian_Free_Online_Certified_Unlearning.md) addresses a separate goal, limiting the effect of named records after a deletion request.

[^study]: [Full paper](https://arxiv.org/abs/2505.18783), Figure 1 and Sections 4–5.
