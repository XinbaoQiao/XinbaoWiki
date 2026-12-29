---
type: publication
title: Hessian-Free Online Certified Unlearning
description: >-
  Precomputing each record’s influence from the training trajectory reduces the
  work needed for each certified deletion.
tags:
  - en
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T21:39:01+08:00'
modified: '2026-12-29T09:05:53.843Z'
content_hash: 'sha256:2dab84522e20499c0a369d31bae1eb8d5ad1dc879578c246427241d0f69736e8'
reviewed_at: '2026-12-29T09:06:14.704Z'
review_due: '2027-03-29'
name: Hessian-Free Online Certified Unlearning
summary: >-
  Precomputing each record’s influence from the training trajectory reduces the
  work needed for each certified deletion.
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
    Even when training stops before convergence, its trajectory can reveal how
    each record shaped the model. Hessian–vector products let the method
    precompute these effects without inverting a large matrix. Each deletion
    then requires adding stored corrections and calibrated noise, which limits
    how well an observer can distinguish the result from retraining under the
    stated assumptions.
  image: /papers/hessian-free/overview.webp
  image_alt: >-
    The left side estimates the effect of a record at the end of training. The
    right side follows how its effect propagates through successive model
    updates.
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
Online certified unlearning must process successive deletions while bounding how distinguishable the released model is from a retrained one. The proposed method estimates each record’s effect on the final parameters from the training trajectory using Hessian–vector products. A deletion then requires aggregating the corresponding corrections and adding calibrated noise.

*Authors*  **[[Xinbao_Qiao|Xinbao Qiao]]**, Meng Zhang, Ming Tang, Ermin Wei.

![ICLR 2025 poster for Hessian-Free Online Certified Unlearning](/papers/hessian-free/poster.webp)

## Overview

A record can change an early update and, through it, every subsequent update. To estimate the effect of leaving the record out, the method follows this chain of changes. This approach applies even when training stops before reaching a minimum of the loss.

## Method

Training produces a sequence of model parameters. After training, the authors use that sequence to estimate a correction vector for each record. They compute the effect of curvature through Hessian–vector products, avoiding the cost of constructing or inverting the full Hessian matrix.

When a request arrives, the system adds the corrections for the records to be removed. It then adds random noise calibrated to the bound on the approximation error. Under the paper’s assumptions, this step limits how well the released model can be distinguished from its retrained counterpart.[^certificate]

## Results

The authors compared predicted and actual parameter changes after retraining logistic regression models and convolutional networks. They also measured the accuracy and cost of processing a sequence of requests. Once the corrections were available, the method reduced request-time computation relative to the Hessian-based baselines in these tests.

## Key takeaways

- **Computation and storage costs** Fast responses to deletion requests require advance computation. Each record needs a correction vector the size of the model’s parameter vector.
- **Accuracy and certification** Similar test accuracy can hide differences between models. The certificate concerns the distributions of the released models and depends on the error bound and the added noise.

## Related research

[[Certified_Data_Removal|Certified data removal]] compares the updated model with retraining on the remaining records. [[DynFrs]] addresses the same deletion request in a random forest, where the method can repair individual branches.

[^certificate]: [Full paper](https://arxiv.org/abs/2404.01712), Algorithm 1, Theorem 4 and Section 5.
