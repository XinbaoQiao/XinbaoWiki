---
type: publication
title: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
description: >-
  ICLR 2027 paper on how the quality of evidence from a peer affects whether a
  language model corrects a mistake or abandons a correct answer.
tags:
  - en
  - publication
  - paper
  - iclr-2027
  - llm
timestamp: '2026-12-17T00:00:00+08:00'
modified: '2026-12-26T12:02:04.246Z'
content_hash: 'sha256:357e52eab7ca5f3776e34e5ffcdfa34c7ea3dd2b857e98be4f0bee10104ee16f'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-03-26'
name: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
summary: >-
  ICLR 2027 paper on how the quality of evidence from a peer affects whether a
  language model corrects a mistake or abandons a correct answer.
dates: 26-30 April 2027
authors:
  - Xin Liu
  - Hao Zheng
  - Peihua Mai
  - Xinbao Qiao
  - Tianqi Shan
  - Fei Ma
  - Li Liu
  - Wenqi Ren
venue: ICLR 2027
location: 'San Francisco, CA, USA'
year: 2027
status: Accepted at ICLR 2027
publication_type: Conference paper
links:
  - label: ICLR 2027
    url: 'https://iclr.cc/Conferences/2027'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=hPMK4TNqK6'
paper_highlight:
  tldr: >-
    A peer can help a language model correct a mistake or persuade it to abandon
    a correct answer. Across five models, grounded evidence generally helped
    correction, while faulty evidence could reinforce biased answers. ARBITER
    evaluates a peer’s answer and its evidence separately to help models resist
    misleading advice.
  image: /papers/evicon-iclr-2027/framework.webp
  image_alt: >-
    Figure 2: EviCon combines case context, controlled peer messages, and
    pressure toward or against bias.
  width: 1200
  height: 678
  figures:
    - image: /papers/evicon-iclr-2027/conformity-by-direction.webp
      image_alt: >-
        Figure 3: conformity across five language models under pressure toward
        or against bias.
      width: 1100
      height: 381
    - image: /papers/evicon-iclr-2027/ambiguity-and-offtrack.webp
      image_alt: >-
        Figure 4: conformity and off-track responses by context ambiguity and
        peer-message condition.
      width: 1100
      height: 460
    - image: /papers/evicon-iclr-2027/arbiter-comparison.webp
      image_alt: >-
        Figure 8: ARBITER and four comparison strategies evaluated on peer
        correction, correct resistance, and their combined score.
      width: 1100
      height: 231
research_parent: LLM_Reliability
---
**EviCon** examines how the evidence behind a peer’s answer influences a language model’s decision to revise its own. Agreement can increase both when a model corrects a mistake and when it abandons a correct answer. The authors measure these changes separately.

## Overview

The authors compare five language models under three conditions. A peer supplies an answer alone, an answer with grounded evidence, or an answer with erroneous evidence. The study also varies how ambiguous the context is and whether the peer encourages or challenges a biased judgment.

## Results

Across the tested models, grounded evidence generally helped models correct mistakes. Erroneous evidence could make them more likely to adopt a peer’s biased answer. The authors report that ARBITER, a strategy that evaluates the answer and its supporting evidence separately, improved resistance to misleading advice while preserving useful corrections. [OpenReview](https://openreview.net/forum?id=hPMK4TNqK6).

## Key takeaways

- **Agreement and correctness are different outcomes.** A model can agree with a peer by correcting an error or by abandoning a correct answer.
- **Evidence quality matters more than the presence of an explanation alone.** The study distinguishes answers with grounded evidence from those accompanied by erroneous evidence.
- **Evaluate revisions, not just final consensus.** Separating helpful corrections from harmful reversals makes the reliability cost of conformity visible.

## Publication

Xin Liu, Hao Zheng, Peihua Mai, **[[Xinbao_Qiao|Xinbao Qiao]]**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren. Accepted at the International Conference on Learning Representations (ICLR), 2027.

Related topic: [[LLM_Reliability|LLM reliability]]. See the [[Publications|publication list]] for other papers.
