---
type: publication
title: Hessian-Free Online Certified Unlearning
description: ICLR 2025 paper on efficient Hessian-free certified machine unlearning.
tags:
  - en
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T21:39:01+08:00'
modified: '2026-12-26T13:34:25.240Z'
content_hash: 'sha256:d303127c5c5d8228e84c92c0ab2f12dfdf3110a0683367a5fa180e94f0ad2706'
reviewed_at: '2026-12-26T13:35:40.370Z'
review_due: '2027-03-26'
name: Hessian-Free Online Certified Unlearning
summary: ICLR 2025 paper on efficient Hessian-free certified machine unlearning.
dates: 24-28 April 2025
authors:
  - Xinbao Qiao
  - Meng Zhang
  - Ming Tang
  - Ermin Wei
venue: ICLR 2025
location: 'Singapore EXPO, Singapore'
year: 2025
status: ICLR 2025 poster
publication_type: Conference paper
links:
  - label: ICLR 2025 conference
    url: 'https://iclr.cc/Conferences/2025'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=C3TrHWanh5'
  - label: arXiv
    url: 'https://arxiv.org/abs/2404.01712'
  - label: Code
    url: 'https://github.com/XinbaoQiao/Hessian-Free-Certified-Unlearning'
paper_highlight:
  tldr: >-
    Planning for deletion during training can make later unlearning a
    lightweight vector update. The method stores per-sample trajectory
    statistics and uses Hessian-vector products, avoiding explicit Hessian
    construction or inversion while providing certified approximation guarantees
    under its assumptions.
  image: /papers/hessian-free/overview.webp
  image_alt: >-
    Poster comparison of empirical-risk-minimizer reweighting and
    model-update-trajectory reweighting.
  width: 1441
  height: 494
  poster:
    image: /papers/hessian-free/poster-preview.webp
    image_alt: Conference paper poster.
    width: 1200
    height: 795
  figures:
    - image: /papers/hessian-free/unlearning-guarantee.webp
      image_alt: >-
        Assumptions, lemmas and the unlearning guarantee (Theorem 4), in
        original typesetting.
      width: 1800
      height: 1071
    - image: /papers/hessian-free/overview.webp
      image_alt: Comparison of empirical-risk and training-trajectory reweighting.
      width: 1441
      height: 494
    - image: /papers/hessian-free/figure-1.webp
      image_alt: >-
        Unlearning verification experiments on logistic regression and CNNs
        (Figure 1).
      width: 1800
      height: 449
research_parent: Machine_Unlearning
---
How would a model have changed if one training example had never appeared? The authors estimate that difference as stochastic training proceeds. When a deletion request arrives, the system uses the stored estimate to update the model. The authors bound the approximation error under the paper’s assumptions.

The paper by **[[Xinbao_Qiao|Xinbao Qiao]]**, Meng Zhang, Ming Tang, and Ermin Wei was accepted at ICLR 2025.

![ICLR 2025 poster for Hessian-Free Online Certified Unlearning](/papers/hessian-free/poster.webp)

## Overview

In [[Certified_Data_Removal|certified data removal]], the benchmark is a model retrained without the requested records. Earlier methods often approximate that model with a Newton correction. Storing and inverting the Hessian can be prohibitive when the number of parameters is large.

The authors follow the sequence of stochastic updates. They can estimate how a sample changes the path of training without requiring the final model to minimize a strictly convex empirical risk.

## Method

The method accumulates an approximate influence vector for each training point through affine stochastic recursion. The recursion tracks the discrepancy between the model trained on the full dataset and the counterfactual model retrained without a requested sample. Because the update can be computed through Hessian-vector products, the algorithm avoids materializing the full Hessian matrix while retaining a certificate-style approximation guarantee.

Once those vectors are available, the system can add the vectors for a batch of requests and apply the sum in one update.

## Key takeaways

- **Deletion begins during training.** Recording each sample’s influence in advance reduces the work needed when deletion requests arrive.
- **Measure cost over the model lifecycle.** Fast responses depend on earlier computation and on space for the per-sample vectors. Both count toward the cost of the system.
- **Accuracy and certification answer different questions.** Similar test accuracy indicates retained predictive utility. The formal guarantee concerns the approximation to retraining under the assumptions of the analysis.

## Results

The paper reports millisecond-level unlearning execution and orders-of-magnitude lower time and storage costs than Hessian-based certified-unlearning baselines. In large-scale application experiments, the method removes a sample through vector additions while preserving test accuracy close to retraining.

The experiments also use membership-inference analysis to examine privacy leakage under repeated model releases.

## Placement

This approach to [[Machine_Unlearning|machine unlearning]] estimates how training would have changed in a differentiable model. [[DynFrs]] handles the same removal request in a forest by repairing tree structures. For [[Trustworthy_AI|trustworthy AI]], the distinction lies in what each method guarantees about the model that remains.
