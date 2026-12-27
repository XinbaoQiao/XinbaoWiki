---
type: Research concept
title: Certified Data Removal
description: Deletion guarantees in machine unlearning.
tags:
  - en
  - research
  - concept
  - research-concept
  - machine-unlearning
timestamp: '2026-05-05T19:52:29+08:00'
modified: '2026-12-27T11:36:31.680Z'
content_hash: 'sha256:3e8220d0fcedd546c206b752e1f6749fdce9bec32d58dadc5915ee276d8e26f8'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
name: Certified Data Removal
summary: Deletion guarantees in machine unlearning.
occupation: Research concept
research_parent: Machine_Unlearning
show_summary: false
---
**Certified Data Removal** refers to machine-learning methods that provide an explicit guarantee about the effect of removing data from a trained model. In [[Machine_Unlearning|machine unlearning]], certification bounds how close the updated model is to a model retrained without the deleted data.[^certified]

## Deletion guarantees and the retraining baseline

The guarantee specifies a quantity to compare, such as a difference between parameter vectors or between distributions of trained models. It also specifies the allowed discrepancy and the assumptions under which the bound holds.

## Hessian-free online deletion

After training, [[Xinbao_Qiao|Xinbao Qiao]] and his coauthors use the saved sequence of model updates to estimate a correction vector for each record. A deletion request then requires adding the relevant corrections and noise calibrated to the error bound. Storing these vectors reduces response time at the cost of memory.

## See also

- [[Hessian_Free_Online_Certified_Unlearning]]
- [[Influence_Functions]]

[^certified]: Guo et al., "Certified Data Removal from Machine Learning Models", ICML 2020, is one reference point for treating deletion as a certified approximation to retraining.
