---
type: Research concept
title: What is synthetic data?
description: 'Generated data used for training, evaluation, and collaboration.'
tags:
  - en
  - research
  - concept
  - research-concept
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:02:04.296Z'
content_hash: 'sha256:75c62e1d5d826291ec361188c0d23abbbfad0895286ed9bd1d2b11122016fede'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
name: What is synthetic data?
summary: 'Generated data used for training, evaluation, and collaboration.'
occupation: Research concept
research_parent: Synthetic_Data_and_Model_Collapse
show_summary: false
---
**Synthetic Data** refers to generated examples that are used in place of, alongside, or as a proxy for real data. In machine learning, synthetic data can expand coverage, reduce annotation cost, protect privacy, or enable evaluation when real data are scarce. It can also introduce failure modes when generated samples are recursively reused without enough real-data anchoring.

## What makes generated examples useful?

Synthetic data can be useful for augmentation and other applications, while recursive reuse introduces risks of its own. Qiao's [[Synthetic_Data_and_Model_Collapse|synthetic-data research]] studies how those risks depend on selection and access to real data.

## Checking coverage across sites

Qiao's ICML 2026 work studies synthetic data under selection bias, low-resource verification, and siloed access. The core concern is not merely that data are generated, but that generation is embedded inside a repeated training loop. When each generation learns from biased selections of earlier outputs, the synthetic distribution can drift away from the original, with low-resource communities especially exposed to tail-mode loss. The project connects synthetic data to [[Data_Selection|data selection]], [[Model_Collapse|model collapse]], and [[Collaborative_Evaluation|collaborative evaluation]].

## See also

- [[Synthetic_Data_and_Model_Collapse]]
- [[Recursive_Synthetic_Data_Training]]
- [[Sample_Selection_Bias]]
- [[When_Sample_Selection_Bias_Precipitates_Model_Collapse]]
