---
type: Research concept
title: LLM Reliability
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
modified: '2026-12-18T13:23:24.088Z'
content_hash: 'sha256:1340e4bc4490a732493c4c02a33d3d5524aae5c36e807e12b526e606ee173ee4'
reviewed_at: '2026-12-18T13:25:32.241Z'
review_due: '2027-06-16'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-18T13:25:32.241Z'
  reviewDue: '2027-06-16'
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
**LLM reliability** asks whether large language models behave consistently, safely, and truthfully in practice. It includes recognizing when the available evidence cannot support an answer.

## Research context

During his 2025 research internship at [NUSRI-CQ](./NUSRI_CQ.md), Qiao worked on trustworthy LLM systems and synthetic-data evaluation. Reliability is used here as an umbrella for problems such as hallucination, data contamination, evaluation leakage, recursive synthetic-data use, and miscalibrated trust in generated outputs. This also matters for [synthetic data](./Synthetic_Data_and_Model_Collapse.md): generated text or multimodal data can become part of future model-training pipelines.

Recent evidence sharpens two distinctions. First, false but fluent outputs are not explained only by missing knowledge: TruthfulQA showed that language models can reproduce widely held human misconceptions, while a 2026 Nature study argued that accuracy-only evaluation can reward guessing over abstaining when evidence is weak.[^truthfulness] Second, reported benchmark performance is not the same as generalization. If evaluation examples overlap with pre-training data, scores can be inflated; a 2025 ICML paper treats this overlap as measurable dataset leakage rather than as an abstract concern.[^leakage] Reliable evaluation should therefore examine factual support, abstention behavior, benchmark freshness, and possible contamination together.

## Connection to Qiao's work

Qiao's [NeurIPS 2026 paper](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) compares LLM and human susceptibility to unsupported relational inference from random, unrelated, or insufficient evidence. It connects his LLM-reliability work to a broader research concern: whether AI systems ground their conclusions in adequate evidence when that evidence is limited, distributed, generated, or potentially misleading.

In [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md) (ICLR 2027), the source of a misleading inference can be another model. The study tracks the direction of each answer change. Two groups with the same final agreement rate can differ in how often their members abandon correct answers.

## See also

- [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md)
- [NUSRI CQ](./NUSRI_CQ.md)
- [Synthetic Data](./Synthetic_Data_and_Model_Collapse.md)
- [Collaborative Evaluation](./Collaborative_Evaluation.md)
- [Trustworthy AI](./Trustworthy_AI.md)

[^truthfulness]: Lin, Hilton, and Evans introduced [TruthfulQA](https://aclanthology.org/2022.acl-long.229/) to measure whether models imitate common false beliefs. Kalai et al. later showed that next-word prediction and accuracy-only evaluation can reward unsupported guessing, and proposed evaluation rules that make abstention incentives explicit in [Nature (2026)](https://www.nature.com/articles/s41586-026-10549-w).

[^leakage]: Choi et al., ["How Contaminated Is Your Benchmark? Measuring Dataset Leakage in Large Language Models with Kernel Divergence"](https://proceedings.mlr.press/v267/choi25b.html), ICML 2025, report that benchmark overlap with pre-training data can inflate evaluation metrics and study a controlled method for measuring that leakage.
