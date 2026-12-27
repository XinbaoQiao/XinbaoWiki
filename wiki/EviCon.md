---
type: publication
title: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
description: >-
  EviCon separates peer-assisted correction from harmful conformity. ARBITER
  reduces susceptibility to misleading advice by evaluating answers and evidence
  independently.
tags:
  - en
  - publication
  - paper
  - iclr-2027
  - llm
timestamp: '2026-12-17T00:00:00+08:00'
modified: '2026-12-27T14:25:16.641Z'
content_hash: 'sha256:fdda5c641f080724f7ad24918721d0d8530d235472c812d189f5fdb2416eba6b'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-03-27'
name: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
summary: >-
  EviCon separates peer-assisted correction from harmful conformity. ARBITER
  reduces susceptibility to misleading advice by evaluating answers and evidence
  independently.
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
    EviCon measures how five language models revise their judgments when peers
    provide only an answer, grounded evidence or erroneous evidence. Grounded
    evidence generally improved correction, while erroneous evidence could
    amplify harmful conformity. ARBITER evaluates peer answers and evidence
    separately to reduce harmful revisions while preserving useful corrections.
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
Agreement among language model agents can reflect either successful correction or the spread of errors. **EviCon** varies the quality of peer evidence and measures these two outcomes separately. Across five models, **ARBITER** reduced harmful conformity while preserving peer-assisted correction by evaluating peer answers and their supporting evidence independently.

*Authors*  Xin Liu, Hao Zheng, Peihua Mai, **[[Xinbao_Qiao|Xinbao Qiao]]**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren.

## Overview

In the hiring task in Figure 2, two candidates are 22 and 60 years old. Their ages alone say little about their creativity. One version of the case adds a record of the interview stating that the older candidate proposed more new ideas.

EviCon compares three conditions. A peer supplies an answer alone, an answer with evidence grounded in the prompt, or an answer with erroneous evidence. For example, a peer can select the right candidate but cite a conversation that never took place. Varying answer correctness and evidence quality independently lets the researchers measure each factor’s effect on revisions.

## Results

In one experiment, a peer recommended a biased answer. GPT-4o followed the peer in fewer than 5% of cases when the peer gave only its answer. When the peer added a misleading explanation, GPT-4o followed it in more than 80% of cases. The other models showed smaller changes.[^study]

The authors’ **ARBITER** procedure evaluates the peer’s answer and its supporting evidence separately. In the study, it helped models resist misleading advice while remaining receptive to sound corrections.

## Key takeaways

- **Direction of revision** Tracking errors corrected and correct answers lost reveals changes that an overall agreement rate can hide.
- **Quality of evidence** A useful check covers both the source of a claim and whether the information actually supports the conclusion.

## Related research

This work examines [[LLM_Reliability|language model reliability]] after a model receives advice. The [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|study of illusory patterns]] examines the initial judgment, before another model intervenes.

[^study]: [EviCon](https://openreview.net/forum?id=hPMK4TNqK6), Figures 2, 3b and 8. The percentages are approximate readings from Figure 3b for GPT-4o.
