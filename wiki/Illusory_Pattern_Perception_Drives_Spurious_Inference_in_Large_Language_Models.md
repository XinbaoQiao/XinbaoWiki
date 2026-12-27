---
type: publication
title: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
description: >-
  In three experiments comparing humans and nine language models, the models
  often inferred stronger spurious associations. Sparse autoencoders revealed
  features linked to frequency bias.
tags:
  - en
  - publication
  - paper
  - accepted
  - neurips-2026
  - llm-reliability
timestamp: '2026-09-25T13:49:35+09:00'
modified: '2026-12-27T14:25:16.651Z'
content_hash: 'sha256:80194a2d0b7ae9e6b4fb0a4191c17ed4874f615f0167651a201b541e62b9f3bf'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-12-27'
name: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
summary: >-
  In three experiments comparing humans and nine language models, the models
  often inferred stronger spurious associations. Sparse autoencoders revealed
  features linked to frequency bias.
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
    Across three experiments, nine language models often inferred stronger
    spurious associations than human participants. Most models favored the
    company with more coverage despite equal proportions of positive reports.
    Sparse autoencoders identified features associated with frequency bias.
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
**Illusory pattern perception** occurs when an observer infers a relationship that the evidence does not support. Across three adapted psychology tasks, nine language models often exhibited this bias more strongly than human participants. The authors used sparse autoencoders to identify associated features and tested their influence by intervening on model activations.[^paper]

*Authors*  Peihua Mai\*, Zhuoyan Shao\*, **[[Xinbao_Qiao|Xinbao Qiao]]**\*, Meng Zhang, Xinyue Zhou, Yan Pang.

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

This study of [[LLM_Reliability|language model reliability]] varied exposure while keeping the proportion of positive reports fixed. [[EviCon]] starts one step later, after a model has answered, and measures the mistakes that peer advice corrects or introduces.

[^paper]: [Full paper](https://arxiv.org/abs/2610.07791), Section 3.1 and Tables 1 and 4. The intervention results concern the community task.
