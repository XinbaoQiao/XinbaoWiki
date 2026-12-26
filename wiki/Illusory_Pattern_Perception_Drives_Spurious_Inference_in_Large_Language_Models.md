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
name: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
summary: >-
  NeurIPS 2026 paper comparing LLM and human illusory pattern perception across
  three psychological tasks, with sparse autoencoder feature analysis.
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
    LLMs can infer associations and causal stories from random or insufficient
    evidence. Human comparisons across three psychological tasks, together with
    sparse-autoencoder feature analysis, identify when these illusory patterns
    arise and which internal features are associated with them.
  image: /papers/illusory-pattern/overview.webp
  image_alt: >-
    Study overview of three psychological tasks and sparse-autoencoder feature
    analysis.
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
Two companies receive the same proportion of favorable reports, but one appears in the news more often. Does a language model judge that company more favorably? In three adapted psychology tasks, the tested models often inferred stronger associations than the human participants did, with differences across models and tasks.[^paper]

The paper by Peihua Mai\*, Zhuoyan Shao\*, **[[Xinbao_Qiao|Xinbao Qiao]]**\*, Meng Zhang, Xinyue Zhou, and Yan Pang was accepted at NeurIPS 2026.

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

Within [[Trustworthy_AI|trustworthy AI]], this study examines [[LLM_Reliability|how language models weigh evidence]] when drawing an initial inference. [[EviCon]] takes up a separate question about when a peer’s advice leads a model to revise an answer.
