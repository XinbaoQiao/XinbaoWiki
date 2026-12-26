---
type: Research topic
title: Data Selection
description: >-
  Which records to keep, how much weight each should have and how to detect gaps
  left by a selection rule.
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T13:35:38.588Z'
content_hash: 'sha256:1b78140485741b3776cc1c36e79bb5183f43ec24a61a6f5a142b1e1015909a3f'
reviewed_at: '2026-12-26T13:35:40.366Z'
review_due: '2027-06-24'
name: Data Selection
summary: >-
  Which records to keep, how much weight each should have and how to detect gaps
  left by a selection rule.
occupation: Research topic
image: /topics/data-selection.webp?v=303cb53fb877
image_alt: A hand lifts a gold diamond from a field of circles and triangles.
image_caption: >-
  A rare example may carry information that a larger group of similar samples
  cannot replace.
research_parent: Data_Centric_Machine_Learning
short_title: Selection and weighting
show_summary: false
---
**Data selection** determines which observations enter a training or evaluation set. Weighting determines how much each observation counts. Removing a duplicate and discarding the only record of a rare event both shrink a dataset, with very different consequences.

## Which examples are worth keeping?

An unusual record might be a labeling error or an important exception. A filter that favors familiar examples can raise the average score of selected records while excluding whole groups. Checking what was rejected against the population of interest helps reveal [[Sample_Selection_Bias|selection bias]].

## How much should a record count?

A hard filter keeps or discards an example. A weighting rule can give less influence to an uncertain observation while retaining it for training. [[Influence_Functions|Influence functions]] estimate how a small change in weight might affect a prediction. Evaluating the result requires checking group errors and performance on independent data.

## Representative research

Qiao and coauthors studied how [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|repeated filtering]] can narrow the range of examples a generator produces. In [[Soft_Weighted_Machine_Unlearning|soft-weighted unlearning]], they examined how changing sample weights affects fairness and robustness. Lowering a weight alone cannot certify deletion.

## See also

- [[Sample_Selection_Bias]]
- [[Data_Centric_Machine_Learning|data-centric machine learning]]
- [[Distributed_Learning]]
- [[Synthetic_Data]]
