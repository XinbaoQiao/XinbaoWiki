---
type: publication
title: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
description: >-
  Soft weighting controls how much each training example contributes to a model
  when fairness, robustness and accuracy compete.
tags:
  - en
  - publication
  - paper
  - accepted
  - aaai-2026
  - machine-unlearning
timestamp: '2026-05-05T21:39:01+08:00'
modified: '2026-12-26T20:19:54.144Z'
content_hash: 'sha256:73e5eeda3a2302bcfd73330b7b6a4da44f05d81f704aae2129cd75e43405f99f'
reviewed_at: '2026-12-26T20:20:48.972Z'
review_due: '2027-12-26'
name: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
summary: >-
  Soft weighting controls how much each training example contributes to a model
  when fairness, robustness and accuracy compete.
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
    Some examples increase accuracy while widening gaps between groups. The
    authors estimate each example’s effects on both objectives and adjust its
    weight. In their tests, this often preserved more accuracy than removing
    selected examples outright.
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
A training example can help a classifier make more correct predictions overall while widening the gap in error rates between groups. **Soft-weighted unlearning** lets the model retain part of that example’s contribution. The same approach can target performance under adversarial perturbations.

*Authors*  **[[Xinbao_Qiao|Xinbao Qiao]]**, Ningning Ding, Yushi Cheng, Meng Zhang.

## Overview

A request to delete a record identifies the data to remove. To narrow an error gap, researchers must decide which examples to change and by how much. Removing every example that widens the gap can reduce accuracy or even reverse the disparity. The authors call this **over-unlearning**.

## Method

The authors estimate the effect of changing each example’s weight on a target metric and on predictive utility. A quadratic program chooses the weights together, subject to a limit on estimated utility loss. It can increase some weights and decrease others. An update based on [[Influence_Functions|influence functions]] or another correction method then changes the model.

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
