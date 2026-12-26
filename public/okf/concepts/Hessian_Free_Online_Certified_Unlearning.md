---
type: publication
title: Hessian-Free Online Certified Unlearning
description: >-
  An online deletion method that uses the training trajectory to estimate how
  the model would change if selected records were omitted.
tags:
  - en
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T21:39:01+08:00'
modified: '2026-12-26T20:19:54.122Z'
content_hash: 'sha256:0cad62f33071964a31c98194acef48b092985c69254dd019b2041be6d83047b3'
reviewed_at: '2026-12-26T20:20:48.972Z'
review_due: '2027-03-26'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T20:20:48.972Z'
  reviewDue: '2027-03-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Hessian_Free_Online_Certified_Unlearning'
  chunking: markdown-heading-v1
source_ids:
  - src-508cc93a8723d9eb
  - src-65d81b8aca549860
  - src-a0a9b7171dc028d2
  - src-faaafad831fbefc5
source_path: wiki/Hessian_Free_Online_Certified_Unlearning.md
---
Retraining a model every time someone withdraws a record can cost far more than the original training run. The authors use the history of model updates to prepare a correction for each record in advance. Later deletion requests can be processed without reading the training set again.

*Authors*  **[Xinbao Qiao](./Xinbao_Qiao.md)**, Meng Zhang, Ming Tang, Ermin Wei.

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

[Certified data removal](./Certified_Data_Removal.md) compares the updated model with retraining on the remaining records. [DynFrs](./DynFrs.md) addresses the same deletion request in a random forest, where the method can repair individual branches.

[^certificate]: [Full paper](https://arxiv.org/abs/2404.01712), Algorithm 1, Theorem 4 and Section 5.
