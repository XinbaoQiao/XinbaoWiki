---
type: publication
title: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
description: >-
  AAAI 2026 paper on soft-weighted unlearning for fairness and robustness
  correction.
tags:
  - en
  - publication
  - paper
  - accepted
  - aaai-2026
  - machine-unlearning
timestamp: '2026-05-05T21:39:01+08:00'
modified: '2026-12-26T13:34:25.270Z'
content_hash: 'sha256:74fa6b10f7db7d50e5d69aaa2d2b6d214933587b73a5dc7b3838126515e3cf59'
reviewed_at: '2026-12-26T13:35:40.379Z'
review_due: '2027-12-26'
name: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
summary: >-
  AAAI 2026 paper on soft-weighted unlearning for fairness and robustness
  correction.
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
    Binary deletion can remove useful signal while correcting fairness or
    robustness. Soft-weighted unlearning assigns each sample a tailored
    continuous weight, balancing the target correction with utility preservation
    rather than treating every selected sample as equally harmful.
  image: /papers/soft-weighted/overview.webp
  image_alt: >-
    Comparison of hard and soft weighting through influence evaluation, data
    reweighting and model correction.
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
A training example can widen an error gap between groups and still help a model predict accurately. How much of its influence should remain? The authors test whether adjusting the weight of each example can improve fairness or robustness while limiting the loss of predictive utility.

The paper by **[[Xinbao_Qiao|Xinbao Qiao]]**, Ningning Ding, Yushi Cheng, and Meng Zhang was accepted at AAAI 2026.

## Overview

A deletion request specifies which records to remove. A request to reduce disparities in error rates or to withstand noisy data leaves a choice of which examples to change and by how much.

The authors call excessive correction **over-unlearning**. Removing every example that hurts one metric can lower overall accuracy, reverse the direction of a disparity, or discard examples whose effects were small to begin with.

## Method

The method assigns each example a continuous weight. A convex quadratic program uses estimated sample effects to choose the weights, which then guide a model update.

The correction proceeds in three steps.

1. Estimate its influence on the chosen fairness or robustness metric and on utility.
2. Optimize the weights jointly subject to a limit on utility loss.
3. Apply the resulting weights through an influence function or another model correction method.

![Soft-weighted unlearning framework](/papers/soft-weighted/framework.webp)

## Key takeaways

- **A sample can help one objective and hurt another.** Estimating both effects helps identify what a deletion would cost.
- **Continuous weights allow partial correction.** A bound on utility loss limits how far the optimization can go to improve the target metric.
- **A smaller weight leaves a record in play.** A fairness or robustness improvement alone cannot establish that a record’s influence has been removed.

## Results

The experiments evaluate fairness and robustness settings across tabular, image, and text datasets, including Adult, Bank, Jigsaw, CelebA, and CIFAR-based robustness evaluations. The paper reports that soft-weighted variants improve fairness or robustness metrics more consistently than hard-weighted schemes while reducing the loss in utility.

The diagnostic experiments also support the premise of the method: leave-one-out and influence-based analyses show that samples harmful to a target metric are not uniformly harmful to utility. This explains why the binary "remove or keep" rule is too coarse for correction-driven unlearning.

## Placement

This use of [[Machine_Unlearning|machine unlearning]] draws on [[Influence_Functions|influence functions]] to change how much individual records matter. The goals come from [[Trustworthy_AI|trustworthy AI]], where researchers assess [[Fairness_and_Robustness|fairness and robustness]] alongside utility. [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] addresses a different obligation, giving a formal guarantee for removal requests.
