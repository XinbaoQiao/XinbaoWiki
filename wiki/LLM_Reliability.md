---
type: Research topic
title: Language model reliability
description: >-
  Language model reliability concerns the ability to ground judgments in
  evidence, recognize uncertainty and resist misleading information.
tags:
  - en
  - research
  - llm
  - topic
  - research-topic
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-27T14:25:16.703Z'
content_hash: 'sha256:5629800fa53d9bbe3cf314c3ce0ac77381e997d724625b56ccf1f930c9b82ce7'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
name: Language model reliability
summary: >-
  Language model reliability concerns the ability to ground judgments in
  evidence, recognize uncertainty and resist misleading information.
aliases:
  - LLM reliability
  - Language model evaluation
occupation: Research topic
image: /topics/llm-reliability.webp?v=f33461eb7a0a
image_alt: A pencil traces a bird on a transparent sheet laid over scattered stars.
image_caption: The lines come from the observer. The points alone admit many interpretations.
research_parent: Trustworthy_AI
short_title: Language model reliability
show_summary: false
---
**Language model reliability** concerns the quality of judgments under incomplete evidence, distribution shifts and conflicting information. Bias in independent reasoning and errors transmitted through interaction can lead to the same final answer and require separate evaluation.

## Evidence and answer revision

If the available observations support several explanations, a model may need to express uncertainty or withhold judgment. If new evidence arrives, a useful evaluation records the answer before and after the change. Advice can correct an error or lead a model to abandon a correct answer. A final agreement rate combines those two outcomes.

## Benchmark validity

TruthfulQA tests whether models reproduce common misconceptions. Separate work shows that accuracy-only evaluation can reward guessing over abstaining when evidence is insufficient.[^truthfulness] Pretraining on test questions can also inflate scores. Measuring this form of dataset leakage helps distinguish familiarity from generalization.[^leakage]

## Representative research

During his internship at [[NUSRI_CQ|NUSRI-CQ]], [[Xinbao_Qiao|Xinbao Qiao]] studied language model reliability and [[Synthetic_Data_and_Model_Collapse|synthetic data evaluation]]. His work with collaborators examines both individual inference and decisions made with peer advice.

- **Individual inference.** Three experiments compared spurious inference in humans and language models. The authors used sparse autoencoders and feature interventions to test how frequency-sensitive representations affect judgments.
- **Multi-agent collaboration.** EviCon measures how often peer advice corrects an error or introduces one. ARBITER evaluates answers and evidence separately and reduced harmful conformity in experiments on five models.

| Paper | Conference |
| --- | --- |
| [[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]] | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |
| [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] | [NeurIPS 2026](https://neurips.cc/Conferences/2026), 6-12 December 2026, Sydney, Australia (main site). |

## See also

- [[Interpretability]]

[^truthfulness]: Lin, Hilton, and Evans introduced [TruthfulQA](https://aclanthology.org/2022.acl-long.229/) to measure whether models imitate common false beliefs. Kalai et al. later showed that next-word prediction and accuracy-only evaluation can reward unsupported guessing, and proposed evaluation rules that make abstention incentives explicit in [Nature (2026)](https://www.nature.com/articles/s41586-026-10549-w).

[^leakage]: Choi et al., ["How Contaminated Is Your Benchmark? Measuring Dataset Leakage in Large Language Models with Kernel Divergence"](https://proceedings.mlr.press/v267/choi25b.html), ICML 2025, report that benchmark overlap with pre-training data can inflate evaluation metrics and study a controlled method for measuring that leakage.
