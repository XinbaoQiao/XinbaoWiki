---
type: publication
title: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
description: >-
  Language models can mistake more coverage for a better record, even when the
  share of positive reports is identical.
tags:
  - en
  - publication
  - paper
  - accepted
  - neurips-2026
  - llm-reliability
timestamp: '2026-09-25T13:49:35+09:00'
modified: '2026-12-29T09:09:29.523Z'
content_hash: 'sha256:fe1082256eb4696f254316a8ff9e0cd0ec5feb791740432ef08dbb76dd0df88a'
reviewed_at: '2026-12-29T09:09:39.502Z'
review_due: '2027-12-29'
language: en
lifecycle:
  status: confirmed
  confidence: 0.95
  review: on venue/status change
  retention: long-lived semantic memory
  reviewedAt: '2026-12-29T09:09:39.502Z'
  reviewDue: '2027-12-29'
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
**Illusory pattern perception** occurs when an observer infers a relationship that the evidence does not support. Across three adapted psychology tasks, nine language models often exhibited this bias more strongly than human participants. The authors used sparse autoencoders to identify associated features and tested their influence by intervening on model activations.[^paper]

*Authors*  Peihua Mai\*, Zhuoyan Shao\*, **[Xinbao Qiao](./Xinbao_Qiao.md)**\*, Meng Zhang, Xinyue Zhou, Yan Pang.

\* Co-first authors.

## Overview

In the community and investment tasks, the researchers varied the number of reports while holding the proportion of favorable reports constant. For example, 16 of 24 reports about one company and 8 of 12 about the other were favorable. Both proportions were two thirds. A third task measured how readily participants inferred a causal link between events from ambiguous accounts.

## Results

In the investment task, the company with fewer reports received 31% of the models’ choices on average and 40% of human choices. One model preferred that company. In the community task the corresponding figures for the less frequently described group were 15% and 46%.[^paper]

The authors used sparse autoencoders to identify patterns of internal activity associated with the choices. Altering a set of features in three open models raised the rate of choosing the less frequently described community by 18 to 29 percentage points. This intervention shows that the selected features influenced those decisions. Other features may also contribute.[^paper]

## Key takeaways

- **Frequency and proportion** Varying the amount of coverage while holding its composition fixed reveals how much weight a model gives to repeated mentions.
- **Variation across models** An average preference can conceal a reversal in an individual model. A bias measured on one task may also be weaker on another.

## Related research

This study of [language model reliability](./LLM_Reliability.md) varied exposure while keeping the proportion of positive reports fixed. [EviCon](./EviCon.md) starts one step later, after a model has answered, and measures the mistakes that peer advice corrects or introduces.

[^paper]: [Full paper](https://arxiv.org/abs/2610.07791), Section 3.1 and Tables 1 and 4. The intervention results concern the community task.
