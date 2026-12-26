---
type: Research concept
title: Data Selection
description: Selection of training or evaluation data under reliability constraints.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:02:04.228Z'
content_hash: 'sha256:8fe584bdb0418e14574898eaf00069ecfe1ca359d6b5b7616b4c1c415e87a33c'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
name: Data Selection
summary: Selection of training or evaluation data under reliability constraints.
occupation: Research concept
image: /topics/data-selection.webp?v=303cb53fb877
image_alt: A hand lifts a gold diamond from a field of circles and triangles.
image_caption: >-
  A rare example may carry information that a larger group of similar samples
  cannot replace.
research_parent: Data_Centric_Machine_Learning
short_title: Data selection
show_summary: false
---
**Data selection** determines which examples a model sees during training. A related choice is how much weight to give each example. Removing a duplicate and discarding the only observation of a rare event both shrink a dataset, with very different consequences.

## Which examples survive the filter?

A filter that favors familiar examples can improve the apparent quality of a batch while narrowing its coverage. Qiao and his coauthors showed how [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|local selection bias]] can compound over successive generations of synthetic data. A generator that rarely sees an event has fewer chances to reproduce it.

## Adjusting a sample’s weight

After training, the same question arises in a different form. How much would a prediction change if one example counted less? [[Influence_Functions|Influence functions]] estimate that change. In [[Soft_Weighted_Machine_Unlearning|soft-weighted unlearning]], the researchers studied partial adjustments to training weights for fairness and robustness objectives. A partial adjustment alone offers no certificate of deletion.

## See also

- [[Sample_Selection_Bias]]
- [[Data_Centric_Machine_Learning|data-centric machine learning]]
- [[Distributed_Learning]]
- [[Synthetic_Data]]
