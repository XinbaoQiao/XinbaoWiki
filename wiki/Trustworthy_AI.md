---
type: Research topic
title: Trustworthy AI
description: How can people check a model’s decisions and correct its mistakes?
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-26T09:17:46.456Z'
content_hash: 'sha256:b1bad8a91decfec71bcbc7f36f8f0700b3599a7272db5169eb89a91267e6dc7e'
reviewed_at: '2026-12-26T09:18:39.002Z'
review_due: '2027-06-24'
name: Trustworthy AI
summary: How can people check a model’s decisions and correct its mistakes?
occupation: Research topic
image: /topics/trustworthy-ai.webp?v=b961b5591406
image_alt: >-
  A magnifying glass reveals a gold diamond connected to turquoise dots by navy
  lines.
image_caption: Auditing a model’s decision means tracing the evidence behind it.
---
**Trustworthy AI** concerns model behavior that can be audited, corrected, updated, or evaluated under realistic constraints.

## Research context

Trustworthy AI encompasses [[Machine_Unlearning|machine unlearning]], [[Fairness_and_Robustness|fairness and robustness]], [[Interpretability|interpretability]], [[LLM_Reliability|LLM reliability]], and [[Collaborative_Evaluation|collaborative evaluation]]. The unifying idea is that reliability is not only a property of a trained model. It also depends on the data process, who can inspect the data, how changes are requested, and how evidence is shared.

## Connection to Qiao's work

Qiao's work contributes to trustworthy AI through concrete mechanisms. Unlearning papers give methods for deleting or correcting data influence. Synthetic-data work studies how recursive training can fail and how distributed parties can detect the failure. The NeurIPS 2026 paper [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] examines a different reliability risk: unsupported relational inference from random, unrelated, or insufficient evidence. AI-and-networks projects study how reliability and efficiency change under communication constraints.

## See also

- [[Machine_Unlearning]]
- [[Synthetic_Data_and_Model_Collapse|Synthetic Data]]
- [[AI_and_Networks]]
- [[Fairness_and_Robustness]]
- [[Interpretability]]
