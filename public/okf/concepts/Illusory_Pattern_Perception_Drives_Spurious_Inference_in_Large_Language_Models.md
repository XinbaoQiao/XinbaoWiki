---
type: publication
title: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
description: >-
  When two companies had the same share of positive reports, most of the models
  tested favored the one with more coverage.
tags:
  - en
  - publication
  - paper
  - accepted
  - neurips-2026
  - llm-reliability
timestamp: '2026-09-25T13:49:35+09:00'
modified: '2026-12-27T06:42:57.131Z'
content_hash: 'sha256:3c39a1c80fe7bac7b5d86187183329646f5f84ed34beb430229df557b3d02167'
reviewed_at: '2026-12-27T06:43:39.321Z'
review_due: '2027-12-27'
language: en
lifecycle:
  status: confirmed
  confidence: 0.95
  review: on venue/status change
  retention: long-lived semantic memory
  reviewedAt: '2026-12-27T06:43:39.321Z'
  reviewDue: '2027-12-27'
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
One company received 16 favorable reports out of 24. The other received 8 out of 12. Both shares were two thirds, yet most of the language models in the study preferred the company they read about more often.[^paper]

*Authors*  Peihua Mai\*, Zhuoyan Shao\*, **[Xinbao Qiao](./Xinbao_Qiao.md)**\*, Meng Zhang, Xinyue Zhou, Yan Pang.

\* Co-first authors.

## Overview

The authors adapted three psychology experiments to compare human judgments with those of nine language models. In the community and investment tasks, they varied the number of reports about each group while holding the share of positive reports constant. A third task measured how readily participants inferred a causal link between events from ambiguous accounts.

## Results

In the investment task, the company with fewer reports received 31% of the models’ choices on average and 40% of human choices. One model preferred that company. In the community task the corresponding figures for the less frequently described group were 15% and 46%.[^paper]

The authors used sparse autoencoders to identify patterns of internal activity associated with the choices. Altering a set of features in three open models raised the rate of choosing the less frequently described community by 18 to 29 percentage points. This intervention shows that the selected features influenced those decisions. Other features may also contribute.[^paper]

## Key takeaways

- **Frequency and proportion** Varying the amount of coverage while holding its composition fixed reveals how much weight a model gives to repeated mentions.
- **Variation across models** An average preference can conceal a reversal in an individual model. A bias measured on one task may also be weaker on another.

## Related research

The study examines the evidence behind an initial judgment. [EviCon](./EviCon.md) extends this line of work on [language model reliability](./LLM_Reliability.md) to judgments revised after advice from a peer.

[^paper]: [Full paper](https://arxiv.org/abs/2610.07791), Section 3.1 and Tables 1 and 4. The intervention results concern the community task.
