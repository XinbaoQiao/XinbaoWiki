---
type: publication
title: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
description: >-
  NeurIPS 2026 paper comparing LLM and human illusory pattern perception across
  three psychological tasks, with sparse autoencoder feature analysis.
tags:
  - en
  - publication
  - paper
  - accepted
  - neurips-2026
  - llm-reliability
timestamp: '2026-09-25T13:49:35+09:00'
modified: '2026-12-26T13:34:25.243Z'
content_hash: 'sha256:181ee82a510b0edeeec13682fdbf97378258bab4049b105814725ffc8125dbff'
reviewed_at: '2026-12-26T13:35:40.370Z'
review_due: '2027-12-26'
language: en
lifecycle:
  status: confirmed
  confidence: 0.95
  review: on venue/status change
  retention: long-lived semantic memory
  reviewedAt: '2026-12-26T13:35:40.370Z'
  reviewDue: '2027-12-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: >-
    wiki:Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models
  chunking: markdown-heading-v1
source_ids:
  - src-19ed8d8ac2a744f7
  - src-2d7834852d5a70ca
  - src-af06ca5886446072
  - src-b005562340a1c871
  - src-d48b0fa9ae43a703
source_path: >-
  wiki/Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md
---
Two companies receive the same proportion of favorable reports, but one appears in the news more often. Does a language model judge that company more favorably? In three adapted psychology tasks, the tested models often inferred stronger associations than the human participants did, with differences across models and tasks.[^paper]

The paper by Peihua Mai\*, Zhuoyan Shao\*, **[Xinbao Qiao](./Xinbao_Qiao.md)**\*, Meng Zhang, Xinyue Zhou, and Yan Pang was accepted at NeurIPS 2026.

\* Co-first authors.

## Overview

The study adapts psychological paradigms into community correlation, investment correlation, and conspiracy belief tasks, directly comparing LLMs with human participants.

The two correlation tasks change the number of observations for each community or company while keeping the ratio of positive to negative observations equal. The conspiracy belief task asks whether ambiguous events appear causally connected.

The authors also compare internal responses to paired prompts using sparse autoencoders (SAEs). They find associations between illusory inferences and features related to perceived frequency and analytical reasoning.[^paper]

## Key takeaways

- **A change in frequency can change a judgment.** Matching proportions while varying the number of reports reveals whether a model gives extra credit to the more familiar group.
- **A relationship needs its own evidence.** Even if a model describes two events accurately, it can still be wrong about one causing the other.
- **Internal signals suggest hypotheses.** The SAE analysis identifies features associated with these judgments in the tested models. Establishing a causal role would require further evidence.

[^paper]: [arXiv:2610.07791](https://arxiv.org/abs/2610.07791).

## Placement

Within [trustworthy AI](./Trustworthy_AI.md), this study examines [how language models weigh evidence](./LLM_Reliability.md) when drawing an initial inference. [EviCon](./EviCon.md) takes up a separate question about when a peer’s advice leads a model to revise an answer.
