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
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.370Z'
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
How would a model have changed if one training example had never appeared? The authors estimate that difference as stochastic training proceeds. When a deletion request arrives, the system uses the stored estimate to update the model. The authors bound the approximation error under the paper’s assumptions.

The paper by **[Xinbao Qiao](./Xinbao_Qiao.md)**, Meng Zhang, Ming Tang, and Ermin Wei was accepted at ICLR 2025.

![ICLR 2025 poster for Hessian-Free Online Certified Unlearning](/papers/hessian-free/poster.webp)

## Overview

In [certified data removal](./Certified_Data_Removal.md), the benchmark is a model retrained without the requested records. Earlier methods often approximate that model with a Newton correction. Storing and inverting the Hessian can be prohibitive when the number of parameters is large.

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

This approach to [machine unlearning](./Machine_Unlearning.md) estimates how training would have changed in a differentiable model. [DynFrs](./DynFrs.md) handles the same removal request in a forest by repairing tree structures. For [trustworthy AI](./Trustworthy_AI.md), the distinction lies in what each method guarantees about the model that remains.
