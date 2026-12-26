---
type: Research topic
title: Language model reliability
description: >-
  How to assess the evidence behind a language model’s answer, its willingness
  to revise and the limits of benchmark scores.
tags:
  - en
  - research
  - llm
  - topic
  - research-topic
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-26T13:35:38.615Z'
content_hash: 'sha256:06346ff65cab42947a123c9e9b2aa59d9a84eb071743f201b59af6898d3f9482'
reviewed_at: '2026-12-26T13:35:40.371Z'
review_due: '2027-06-24'
name: Language model reliability
summary: >-
  How to assess the evidence behind a language model’s answer, its willingness
  to revise and the limits of benchmark scores.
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
**Language model reliability** concerns when a model’s answers deserve confidence. A correct answer can come from a guess, and a persuasive explanation can rest on weak evidence. The distinction becomes important when a model faces an unfamiliar question or receives conflicting advice.

## When should a model change its answer?

If the available observations support several explanations, a model may need to express uncertainty or withhold judgment. If new evidence arrives, a useful evaluation records the answer before and after the change. Advice can correct an error or lead a model to abandon a correct answer. A final agreement rate combines those two outcomes.

## What a benchmark measures

TruthfulQA tests whether models reproduce common misconceptions. Separate work shows that accuracy-only evaluation can reward guessing over abstaining when evidence is insufficient.[^truthfulness] Pretraining on test questions can also inflate scores. Measuring this form of dataset leakage helps distinguish familiarity from generalization.[^leakage]

## Representative research

Qiao worked on language model reliability and [[Synthetic_Data_and_Model_Collapse|synthetic data evaluation]] during his research internship at [[NUSRI_CQ|NUSRI-CQ]]. Two studies examine different sources of error.

- In [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|three psychological tasks]], Qiao and coauthors compared the patterns people and models inferred from random, unrelated or insufficient observations.
- [[EviCon]] examines how the quality of another model’s evidence affects the direction of an answer revision.

## See also

- [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models]]
- [[NUSRI_CQ]]
- [[Synthetic_Data_and_Model_Collapse|Synthetic Data]]
- [[Collaborative_Evaluation]]
- [[Trustworthy_AI]]

[^truthfulness]: Lin, Hilton, and Evans introduced [TruthfulQA](https://aclanthology.org/2022.acl-long.229/) to measure whether models imitate common false beliefs. Kalai et al. later showed that next-word prediction and accuracy-only evaluation can reward unsupported guessing, and proposed evaluation rules that make abstention incentives explicit in [Nature (2026)](https://www.nature.com/articles/s41586-026-10549-w).

[^leakage]: Choi et al., ["How Contaminated Is Your Benchmark? Measuring Dataset Leakage in Large Language Models with Kernel Divergence"](https://proceedings.mlr.press/v267/choi25b.html), ICML 2025, report that benchmark overlap with pre-training data can inflate evaluation metrics and study a controlled method for measuring that leakage.
