---
type: Research concept
title: Language model reliability
description: >-
  When language models infer patterns from noise or revise correct answers in
  response to misleading evidence.
tags:
  - en
  - research
  - concept
  - research-concept
  - llm
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-26T12:06:57.922Z'
content_hash: 'sha256:e3d85a345248c2b8c00954b3edf4f087d9ec191ebda53fd14286a1afe407d1ed'
reviewed_at: '2026-12-26T12:07:08.287Z'
review_due: '2027-06-24'
language: en
aliases:
  - LLM reliability
  - Language model evaluation
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T12:07:08.287Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:LLM_Reliability'
  chunking: markdown-heading-v1
source_ids:
  - src-11be10768dbb7de0
  - src-44708abf72c85407
  - src-8e21f24eb6b80d2c
source_path: wiki/LLM_Reliability.md
---
A reliable language model should be able to withhold judgment when evidence is weak and revise an answer when better evidence arrives. Qiao’s studies distinguish two sources of error. A model can infer a relationship from noise or give too much weight to a peer’s explanation.

During his research internship at [NUSRI-CQ](./NUSRI_CQ.md), Qiao studied LLM reliability alongside [synthetic-data evaluation](./Synthetic_Data_and_Model_Collapse.md). Both problems require deciding whether an answer or example has enough supporting evidence.

## Seeing a pattern in noise

In [three psychological tasks](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md), Qiao and his coauthors compared the relationships that people and language models inferred from random, unrelated or insufficient observations. A convincing explanation can accompany a conclusion that the observations do not support.

## When another model disagrees

[EviCon](./EviCon.md) tracks how an answer changes after a model receives advice. Two groups can end with the same level of agreement even if one group corrects errors and the other abandons correct answers. The direction of each revision matters.

## What a benchmark measures

TruthfulQA tests whether models reproduce common misconceptions. Separate work shows that accuracy-only evaluation can reward guessing over abstaining when evidence is insufficient.[^truthfulness] Pretraining on test questions can also inflate scores. Measuring this form of dataset leakage helps distinguish familiarity from generalization.[^leakage]

## See also

- [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md)
- [NUSRI CQ](./NUSRI_CQ.md)
- [Synthetic Data](./Synthetic_Data_and_Model_Collapse.md)
- [Collaborative Evaluation](./Collaborative_Evaluation.md)
- [Trustworthy AI](./Trustworthy_AI.md)

[^truthfulness]: Lin, Hilton, and Evans introduced [TruthfulQA](https://aclanthology.org/2022.acl-long.229/) to measure whether models imitate common false beliefs. Kalai et al. later showed that next-word prediction and accuracy-only evaluation can reward unsupported guessing, and proposed evaluation rules that make abstention incentives explicit in [Nature (2026)](https://www.nature.com/articles/s41586-026-10549-w).

[^leakage]: Choi et al., ["How Contaminated Is Your Benchmark? Measuring Dataset Leakage in Large Language Models with Kernel Divergence"](https://proceedings.mlr.press/v267/choi25b.html), ICML 2025, report that benchmark overlap with pre-training data can inflate evaluation metrics and study a controlled method for measuring that leakage.
