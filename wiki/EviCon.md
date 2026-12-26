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
modified: '2026-12-26T13:34:25.236Z'
content_hash: 'sha256:4b4e5c08f6d9b57a8308dd29784cbbd83aee3eaa91efad258f28b806abb12840'
reviewed_at: '2026-12-26T13:35:40.368Z'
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
A language model can come to agree with a peer in two ways. It can correct an error, or it can give up a correct answer. **EviCon** tracks both changes separately and tests how the evidence behind a peer’s advice affects the outcome.

## Overview

The authors compare five language models under three conditions. A peer supplies an answer alone, an answer with grounded evidence, or an answer with erroneous evidence. The study also varies how ambiguous the context is and whether the peer encourages or challenges a biased judgment.

## Results

Across the tested models, grounded evidence generally helped models correct mistakes. Erroneous evidence could make them more likely to adopt a peer’s biased answer. The authors report that ARBITER, a strategy that evaluates the answer and its supporting evidence separately, improved resistance to misleading advice while preserving useful corrections. [OpenReview](https://openreview.net/forum?id=hPMK4TNqK6).

## Key takeaways

- **Record the first answer.** The same final agreement rate can conceal different numbers of errors corrected and correct answers lost.
- **Check the grounds for a revision.** In these experiments, a faulty explanation could reinforce a peer’s bias. Grounded evidence generally helped the model correct mistakes.
- **Evaluate a safeguard in both directions.** A useful check should help a model resist misleading advice while leaving it open to a sound correction.

## Publication

Xin Liu, Hao Zheng, Peihua Mai, **[[Xinbao_Qiao|Xinbao Qiao]]**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren. Accepted at the International Conference on Learning Representations (ICLR), 2027.

In [[LLM_Reliability|language model reliability]], EviCon studies how a judgment changes after a peer intervenes. [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Related work on pattern perception]] asks how a model forms its own judgment from incomplete evidence.

[[Publications|All publications]]
