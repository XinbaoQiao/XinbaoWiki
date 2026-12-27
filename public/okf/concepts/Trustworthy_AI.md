---
type: Research area
title: Trustworthy AI
description: 'Reliability, interpretability and controllability of AI systems.'
tags:
  - en
  - research
  - trustworthy-ai
  - area
  - research-area
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-27T11:36:31.748Z'
content_hash: 'sha256:094336cb32cabda9d73a85f0778dcac0440666666697ad068707310cfd5b6cdb'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T11:37:02.924Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Trustworthy_AI'
  chunking: markdown-heading-v1
source_ids:
  - src-998b6c4324199ad3
  - src-b005562340a1c871
  - src-ea6243f5808c707b
source_path: wiki/Trustworthy_AI.md
---
**Trustworthy AI** studies the reliability, interpretability and controllability of AI systems. [Xinbao Qiao](./Xinbao_Qiao.md) examines how models respond to changing evidence, which factors shape their judgments and how targeted interventions affect other capabilities.

## Reliability

Reliability concerns the accuracy of a model’s judgments as the evidence, user population or setting changes. Models with similar overall accuracy can make very different errors under particular conditions.

1. **[Language model reliability](./LLM_Reliability.md)** A model may infer a pattern from noise or abandon a correct answer after receiving poor advice.
2. **[Fairness and robustness](./Fairness_and_Robustness.md)** Comparisons across groups and test conditions reveal disparities in errors and sensitivity to changes in the data.

## Interpretability

[Interpretability](./Interpretability.md) studies the evidence behind a prediction. Training data attribution identifies examples that may have influenced it. Researchers can then adjust the weights of those examples and test whether the prediction changes as the explanation suggests.

## Controllability

Controllability concerns the ability to change a specific behavior while preserving other capabilities. For example, researchers can adjust the weights of training examples to reduce error disparities between groups, then check for unintended changes in accuracy elsewhere. For data deletion, the reference is a model trained without the record. [A removal certificate](./Certified_Data_Removal.md) specifies the conditions and tolerance of that comparison.

## Publications

[Xinbao Qiao](./Xinbao_Qiao.md)’s studies of language models examine the evidence behind an initial judgment and the advice that changes it. His work on training data examines whether adjusting sample weights can narrow group disparities or improve robustness while preserving accuracy.

| Paper | Conference |
| --- | --- |
| [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md) | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |
| [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) | [NeurIPS 2026](https://neurips.cc/Conferences/2026), 6-12 December 2026, Sydney, Australia (main site). |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |

## See also

- [Machine unlearning](./Machine_Unlearning.md)
- [Data selection](./Data_Selection.md)
