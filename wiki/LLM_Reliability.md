---
type: Research concept
title: LLM Reliability
description: Reliability of large language model systems in realistic use.
tags:
  - en
  - research
  - concept
  - research-concept
  - llm
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-18T03:54:15.083Z'
content_hash: 'sha256:b7d3d7b5543b03de804d330452baedc72bd1607a94a9e660ebd113f9a7ad1d03'
reviewed_at: '2026-12-18T03:54:30.340Z'
review_due: '2027-06-16'
name: LLM Reliability
summary: Reliability of large language model systems in realistic use.
occupation: Research concept
---
**LLM reliability** asks whether large language models behave consistently, safely, and truthfully in practice. It includes recognizing when the available evidence cannot support an answer.

## Research context

During his 2025 research internship at [[NUSRI_CQ|NUSRI-CQ]], Qiao worked on trustworthy LLM systems and synthetic-data evaluation. Reliability is used here as an umbrella for problems such as hallucination, data contamination, evaluation leakage, recursive synthetic-data use, and miscalibrated trust in generated outputs. This also matters for [[Synthetic_Data_and_Model_Collapse|synthetic data]]: generated text or multimodal data can become part of future model-training pipelines.

Recent evidence sharpens two distinctions. First, false but fluent outputs are not explained only by missing knowledge: TruthfulQA showed that language models can reproduce widely held human misconceptions, while a 2026 Nature study argued that accuracy-only evaluation can reward guessing over abstaining when evidence is weak.[^truthfulness] Second, reported benchmark performance is not the same as generalization. If evaluation examples overlap with pre-training data, scores can be inflated; a 2025 ICML paper treats this overlap as measurable dataset leakage rather than as an abstract concern.[^leakage] Reliable evaluation should therefore examine factual support, abstention behavior, benchmark freshness, and possible contamination together.

## Connection to Qiao's work

Qiao's [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|NeurIPS 2026 paper]] compares LLM and human susceptibility to unsupported relational inference from random, unrelated, or insufficient evidence. It connects his LLM-reliability work to a broader research concern: whether AI systems ground their conclusions in adequate evidence when that evidence is limited, distributed, generated, or potentially misleading.

[[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]], accepted at ICLR 2027, examines when peer evidence helps or misleads language models in multi-agent discussions.

## See also

- [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models]]
- [[NUSRI_CQ]]
- [[Synthetic_Data_and_Model_Collapse|Synthetic Data]]
- [[Collaborative_Evaluation]]
- [[Trustworthy_AI]]

[^truthfulness]: Lin, Hilton, and Evans introduced [TruthfulQA](https://aclanthology.org/2022.acl-long.229/) to measure whether models imitate common false beliefs. Kalai et al. later showed that next-word prediction and accuracy-only evaluation can reward unsupported guessing, and proposed evaluation rules that make abstention incentives explicit in [Nature (2026)](https://www.nature.com/articles/s41586-026-10549-w).

[^leakage]: Choi et al., ["How Contaminated Is Your Benchmark? Measuring Dataset Leakage in Large Language Models with Kernel Divergence"](https://proceedings.mlr.press/v267/choi25b.html), ICML 2025, report that benchmark overlap with pre-training data can inflate evaluation metrics and study a controlled method for measuring that leakage.
