---
type: publication
title: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
description: >-
  Reweighting examples can narrow error gaps between groups while preserving
  information that outright deletion would discard.
tags:
  - en
  - publication
  - paper
  - accepted
  - aaai-2026
  - machine-unlearning
timestamp: '2026-05-05T21:39:01+08:00'
modified: '2026-12-29T09:04:49.345Z'
content_hash: 'sha256:e12849c0ebc9d254fd8d54cf5cdf2954cce462fa7effabcd06fa6e43989bf678'
reviewed_at: '2026-12-29T09:06:14.704Z'
review_due: '2027-12-29'
name: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
summary: >-
  Reweighting examples can narrow error gaps between groups while preserving
  information that outright deletion would discard.
dates: 20-27 January 2026
authors:
  - Xinbao Qiao
  - Ningning Ding
  - Yushi Cheng
  - Meng Zhang
venue: AAAI 2026
location: 'Singapore EXPO, Singapore'
year: 2026
status: accepted
publication_type: Conference paper
links:
  - label: AAAI 2026 conference
    url: 'https://aaai.org/conference/aaai/aaai-26/'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=bCPJ6Jiqv7'
  - label: arXiv
    url: 'https://arxiv.org/abs/2505.18783'
  - label: AAAI article
    url: 'https://ojs.aaai.org/index.php/AAAI/article/view/39681'
paper_highlight:
  tldr: >-
    Deleting a record to reduce bias can also remove information that helps the
    model predict accurately. Soft-weighted unlearning adjusts how much each
    example counts under a limit on estimated utility loss. In fairness and
    adversarial robustness tests, it often preserved more predictive utility
    than binary removal.
  image: /papers/soft-weighted/overview.webp
  image_alt: >-
    The two paths start with the same influence estimates. One keeps or removes
    each example, while the other adjusts the size of its contribution before
    updating the model.
  width: 1398
  height: 396
  figures:
    - image: /papers/soft-weighted/overview.webp
      image_alt: Soft-weighted unlearning framework.
      width: 1398
      height: 396
    - image: /papers/soft-weighted/figure-1.webp
      image_alt: Actual utility and fairness or robustness changes (Figure 1).
      width: 1116
      height: 707
    - image: /papers/soft-weighted/figure-2.webp
      image_alt: Fairness and robustness performance across datasets (Figure 2).
      width: 1778
      height: 1400
research_parent: Machine_Unlearning
---
A training example can improve accuracy while widening disparities in error rates across groups. Removing it entirely sacrifices useful information. **Soft-weighted unlearning** replaces binary removal decisions with continuous sample weights, optimized through a convex quadratic program for fairness or adversarial robustness subject to a bound on estimated utility loss.

*Authors*  **[[Xinbao_Qiao|Xinbao Qiao]]**, Ningning Ding, Yushi Cheng, Meng Zhang.

## Overview

A request to delete a record identifies the data to remove. To narrow an error gap, researchers must decide which examples to change and by how much. Removing every example that widens the gap can reduce accuracy or even reverse the disparity. The authors call this **over-unlearning**.

## Method

The authors estimate the effect of changing each example’s weight on a target metric and on predictive utility. A convex quadratic program chooses the weights together, subject to a limit on estimated utility loss. It can increase some weights and decrease others. An update based on [[Influence_Functions|influence functions]] or another correction method then changes the model.

![Soft-weighted unlearning framework](/papers/soft-weighted/framework.webp)

## Results

In the Adult income prediction experiment, the authors removed one record at a time to measure its effects. Some removals improved fairness at the expense of accuracy. Others improved both. Treating all of these records alike discarded useful information.[^study]

Across the tabular, image and text tasks tested, soft weighting often improved fairness or adversarial robustness with less loss of utility than the corresponding keep-or-remove rule.

## Key takeaways

- **Utility constraints on reweighting** The optimization limits estimated utility loss. The actual change in accuracy still needs to be measured on held-out data.
- **Model correction and deletion** A smaller error gap can be valuable even if every example still contributes to the model. It cannot certify that a particular record has been forgotten.

## Related research

This work connects [[Data_Selection|sample weighting]] with [[Fairness_and_Robustness|fairness and robustness]]. [[Hessian_Free_Online_Certified_Unlearning|Certified unlearning]] addresses a separate goal, limiting the effect of named records after a deletion request.

[^study]: [Full paper](https://arxiv.org/abs/2505.18783), Figure 1 and Sections 4–5.
