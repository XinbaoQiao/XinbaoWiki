---
type: Research concept
title: Fairness and Robustness
description: Fairness and robustness as goals of data-driven model correction.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-26T12:02:04.249Z'
content_hash: 'sha256:1ce529a4dc2ad9b77083be309c4feb9e359bbce9444f4e73fbe507b987a5160d'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
name: Fairness and Robustness
summary: Fairness and robustness as goals of data-driven model correction.
occupation: Research concept
research_parent: Trustworthy_AI
show_summary: false
---
**Fairness and Robustness** are reliability objectives that can sometimes be improved by changing the training data or their weights. Fairness concerns systematic performance or treatment differences across groups, while robustness concerns stability under perturbations, corruptions, adversarial inputs, or distribution shift.

## Group errors and unreliable labels

Qiao's unlearning work also studies how deletion affects fairness and robustness. In [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure]], the operation is generalized from binary erasure to continuous weighting, allowing a data subset to be partially removed, corrected, or emphasized. This makes fairness and robustness part of the data-operation layer rather than a separate post-processing step.

## Adjusting the weight of a record

Qiao's AAAI 2026 paper frames soft-weighted unlearning as a way to solve non-binary correction problems. The method adjusts how much influence each sample retains to improve fairness or robustness while limiting utility loss. It uses data weights as an intervention in [[Data_Centric_Machine_Learning|data-centric machine learning]] and supports the [[Trustworthy_AI|Trustworthy AI]] goal of reliable model behavior under social or adversarial constraints.

## See also

- [[Soft_Weighted_Machine_Unlearning]]
- [[Machine_Unlearning]]
- [[Trustworthy_AI]]
- [[Influence_Functions]]
