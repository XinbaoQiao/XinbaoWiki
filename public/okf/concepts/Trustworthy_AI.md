---
type: Research area
title: Trustworthy AI
description: >-
  When models learn from one another, reliable decisions depend on
  distinguishing useful evidence from repeated mistakes.
tags:
  - en
  - research
  - trustworthy-ai
  - area
  - research-area
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-29T18:52:49.064Z'
content_hash: 'sha256:095229a61d45348f5a2401958a98639d094c750998c7c5a7d3600a9118af6485'
reviewed_at: '2026-12-29T18:53:22.421Z'
review_due: '2027-06-27'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-29T18:53:22.421Z'
  reviewDue: '2027-06-27'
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
The people who rely on a model and those affected by its decisions both need to know when to question it. In **Trustworthy AI**, [Xinbao Qiao](./Xinbao_Qiao.md) studies when models make errors, what evidence drives their judgments and how those judgments can be corrected. A broader goal is to make review meaningful in practice. People should be able to locate a questionable assumption, supply evidence to challenge it and see whether the decision changes for the right reason.

## Reliability

Similar overall accuracy can conceal different errors. Researchers can hold a question fixed and vary the advice a model receives, or hold the model fixed and compare error rates across groups.

1. **[Language model reliability](./LLM_Reliability.md)** A model may infer a pattern from noise or abandon a correct answer after receiving poor advice.
2. **[Fairness and robustness](./Fairness_and_Robustness.md)** Comparisons across groups and test conditions reveal disparities in errors and sensitivity to changes in the data.

## Interpretability

[Interpretability](./Interpretability.md) gives researchers a way to test an account of a decision. If a training example appears responsible for a mistake, they can reduce its weight and check whether the prediction changes in the expected direction.

## Controllability

Controllability concerns the ability to change a specific behavior while preserving other capabilities. For example, researchers can adjust the weights of training examples to reduce error disparities between groups, then check for unintended changes in accuracy elsewhere. For data deletion, the reference is a model trained without the record. [A removal certificate](./Certified_Data_Removal.md) specifies the conditions and tolerance of that comparison.

## Publications

[Xinbao Qiao](./Xinbao_Qiao.md) and collaborators compared spurious inference in humans and language models and tested the influence of frequency-sensitive features through interventions. In multi-agent systems, their EviCon framework measures how often peer advice corrects an error or introduces one.

| Paper | Conference |
| --- | --- |
| [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md) | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |
| [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) | [NeurIPS 2026](https://neurips.cc/Conferences/2026), 6-12 December 2026, Sydney, Australia (main site). |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |

## See also

- [Machine unlearning](./Machine_Unlearning.md)
- [Data selection](./Data_Selection.md)
