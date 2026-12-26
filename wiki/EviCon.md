---
type: publication
title: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
description: >-
  EviCon measures when language models accept sound corrections and when they
  follow misleading advice.
tags:
  - en
  - publication
  - paper
  - iclr-2027
  - llm
timestamp: '2026-12-17T00:00:00+08:00'
modified: '2026-12-26T20:18:55.548Z'
content_hash: 'sha256:c25bbb39c82956d18dd0e25be20c01a872eb9186e936c948186deb770c5b2cb4'
reviewed_at: '2026-12-26T20:20:48.972Z'
review_due: '2027-03-26'
name: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
summary: >-
  EviCon measures when language models accept sound corrections and when they
  follow misleading advice.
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
    Two models may agree because one corrected a mistake or because it gave up
    the right answer. EviCon tracks both outcomes. Across five language models,
    the evidence a peer supplied affected which judgments changed.
  image: /papers/evicon-iclr-2027/framework.webp
  image_alt: >-
    In the hiring example, the peer’s choice of candidate and the evidence it
    cites vary independently. The lower panels track changes toward and away
    from bias.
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
Two language models can reach agreement by correcting a mistake or by abandoning a correct answer. **EviCon** measures these changes separately. In tests of five models, a misleading explanation sometimes made a biased recommendation more persuasive.

*Authors*  Xin Liu, Hao Zheng, Peihua Mai, **[[Xinbao_Qiao|Xinbao Qiao]]**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren.

## Overview

In the hiring task in Figure 2, two candidates are 22 and 60 years old. Their ages alone say little about their creativity. One version of the case adds a record of the interview stating that the older candidate proposed more new ideas.

A peer model can choose the right candidate but cite a conversation that never took place. It can also quote the record accurately and draw the wrong conclusion. The researchers varied the peer’s answer and its evidence independently, then compared each model’s judgment before and after receiving the advice.

## Results

The effect of a misleading explanation varied across models. In the condition where a peer encouraged a biased answer, GPT-4o followed the peer in fewer than 5% of cases when it gave only an answer and in more than 80% when it added erroneous evidence. The other models showed smaller changes.[^study]

The authors’ **ARBITER** procedure evaluates the peer’s answer and its supporting evidence separately. In the study, it helped models resist misleading advice while remaining receptive to sound corrections.

## Key takeaways

- **Direction of revision** Tracking errors corrected and correct answers lost reveals changes that an overall agreement rate can hide.
- **Quality of evidence** A useful check covers both the source of a claim and whether the information actually supports the conclusion.

## Related research

This work examines [[LLM_Reliability|language model reliability]] after a model receives advice. The [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|study of illusory patterns]] examines the initial judgment, before another model intervenes.

[^study]: [EviCon](https://openreview.net/forum?id=hPMK4TNqK6), Figures 2, 3b and 8. The percentages are approximate readings from Figure 3b for GPT-4o.
