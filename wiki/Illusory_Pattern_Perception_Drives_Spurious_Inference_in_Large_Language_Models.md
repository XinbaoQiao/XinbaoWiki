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
name: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
summary: >-
  When two companies had the same share of positive reports, most of the models
  tested favored the one with more coverage.
occupation: NeurIPS 2026 paper
dates: 6-12 December 2026
authors:
  - Peihua Mai
  - Zhuoyan Shao
  - Xinbao Qiao
  - Meng Zhang
  - Xinyue Zhou
  - Yan Pang
venue: NeurIPS 2026
location: 'Sydney, Australia (main site)'
year: 2026
status: accepted
publication_type: Conference paper
links:
  - label: NeurIPS 2026 conference
    url: 'https://neurips.cc/Conferences/2026'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=VLcmdFfRQc'
  - label: arXiv
    url: 'https://arxiv.org/abs/2610.07791'
  - label: PDF
    url: 'https://arxiv.org/pdf/2610.07791'
  - label: Code
    url: 'https://github.com/NusIoraPrivacy/illusory'
paper_highlight:
  tldr: >-
    Two companies received the same proportion of favorable coverage, but one
    appeared in twice as many reports. Across nine language models, the company
    with fewer reports received 31% of choices on average, compared with 40%
    among human participants.
  image: /papers/illusory-pattern/overview.webp
  image_alt: >-
    The three tasks compare judgments about communities, companies and possible
    causal connections. The authors also studied which internal features changed
    with these judgments.
  width: 1800
  height: 839
  figures:
    - image: /papers/illusory-pattern/human-comparison.webp
      image_alt: Human and LLM responses across three tasks (Table 1).
      width: 1740
      height: 778
    - image: /papers/illusory-pattern/figure-2.webp
      image_alt: Human and LLM responses with chain-of-thought prompting (Figure 2).
      width: 1657
      height: 479
    - image: /papers/illusory-pattern/figure-3.webp
      image_alt: Pooled activation changes by SAE feature category (Figure 3).
      width: 1723
      height: 617
research_parent: LLM_Reliability
---
One company received 16 favorable reports out of 24. The other received 8 out of 12. Both shares were two thirds, yet most of the language models in the study preferred the company they read about more often.[^paper]

*Authors*  Peihua Mai\*, Zhuoyan Shao\*, **[[Xinbao_Qiao|Xinbao Qiao]]**\*, Meng Zhang, Xinyue Zhou, Yan Pang.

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

The study examines the evidence behind an initial judgment. [[EviCon]] extends this line of work on [[LLM_Reliability|language model reliability]] to judgments revised after advice from a peer.

[^paper]: [Full paper](https://arxiv.org/abs/2610.07791), Section 3.1 and Tables 1 and 4. The intervention results concern the community task.
