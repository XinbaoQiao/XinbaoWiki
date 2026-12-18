---
type: publication
title: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
description: >-
  Tests when a language model benefits from a peer’s answer and when faulty
  evidence leads it to abandon a correct answer.
tags:
  - en
  - publication
  - paper
  - iclr-2027
  - llm
timestamp: '2026-12-17T00:00:00+08:00'
modified: '2026-12-18T11:46:40.647Z'
content_hash: 'sha256:ecb1ae0f4a98450c314dde3a7b8ef104910fd52f917b8e6c83032eb8d1252738'
reviewed_at: '2026-12-18T11:47:07.263Z'
review_due: '2027-03-18'
name: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
summary: >-
  Tests when a language model benefits from a peer’s answer and when faulty
  evidence leads it to abandon a correct answer.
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
location: 'Moscone Center, San Francisco, CA, USA'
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
    EviCon separates when a language model corrects a mistake after seeing a
    peer’s answer from when it abandons a correct answer. It varies evidence
    quality, pressure direction, and ambiguity across five models; ARBITER
    evaluates a peer’s answer and its supporting evidence separately to preserve
    useful corrections while resisting misleading influence.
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
---
The paper asks what makes a language model change its answer after seeing a peer’s response. Agreement can correct an initial mistake, but it can also turn a correct answer into an error. The study distinguishes these outcomes rather than treating agreement itself as a sign of reliability.

## Overview

Across five language models, the authors compare three kinds of peer input: an answer alone, an answer accompanied by grounded evidence, and an answer accompanied by erroneous evidence. The comparison isolates the role of the evidence behind a peer’s answer. The paper also introduces ARBITER as part of its study of evidence-sensitive collaboration.

## Key takeaways

- **Agreement and correctness are different outcomes.** A model can agree with a peer by correcting an error or by abandoning a correct answer.
- **Evidence quality matters more than the presence of an explanation alone.** The study distinguishes answers with grounded evidence from those accompanied by erroneous evidence.
- **Evaluate revisions, not just final consensus.** Separating helpful corrections from harmful reversals makes the reliability cost of conformity visible.

## Publication

Xin Liu, Hao Zheng, Peihua Mai, **[[Xinbao_Qiao|Xinbao Qiao]]**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren. Accepted at the International Conference on Learning Representations (ICLR), 2027. [OpenReview](https://openreview.net/forum?id=hPMK4TNqK6).

Related topic: [[LLM_Reliability|LLM reliability]]. See the [[Publications|publication list]] for other papers.
