---
type: publication
title: When Sample Selection Bias Precipitates Model Collapse
description: >-
  ICML 2026 paper on how limited local data can lead a verifier to reject rare
  but valid examples across generations of training.
tags:
  - en
  - publication
  - paper
  - accepted
  - icml-2026
  - synthetic-data
timestamp: '2026-06-02T22:56:50+08:00'
modified: '2026-12-26T12:06:57.945Z'
content_hash: 'sha256:274027388b0f8f23baaa9d0b22e151039214b92b23ede4a1f0090887f6407cf3'
reviewed_at: '2026-12-26T12:07:08.287Z'
review_due: '2027-12-26'
language: en
lifecycle:
  status: confirmed
  confidence: 0.95
  review: on venue/status change
  retention: long-lived semantic memory
  reviewedAt: '2026-12-26T12:07:08.287Z'
  reviewDue: '2027-12-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:When_Sample_Selection_Bias_Precipitates_Model_Collapse'
  chunking: markdown-heading-v1
source_ids:
  - src-03bf1b2f9af65762
  - src-4144e3776ac496d0
  - src-766234e11681dad2
  - src-94b169d5c233e588
source_path: wiki/When_Sample_Selection_Bias_Precipitates_Model_Collapse.md
---
A verifier with little local data may reject rare but valid synthetic samples. Over successive rounds of training, this [selection bias](./Sample_Selection_Bias.md) can accelerate [model collapse](./Model_Collapse.md). The paper explores how participants can use [Wasserstein geometry](./Wasserstein_Geometry.md) to broaden the basis for evaluation while keeping raw data local.

The paper by **[Xinbao Qiao](./Xinbao_Qiao.md)**, Xianglong Du, Wei Liu, Jingqi Zhang, Peihua Mai, Meng Zhang, and Yan Pang was accepted at ICML 2026.

![ICML 2026 poster for When Sample Selection Bias Precipitates Model Collapse](/papers/model-collapse/poster.webp)

## Overview

The paper studies [model collapse](./Model_Collapse.md) in recursive synthetic-data training. Prior work often treats data selection as a stabilizing tool: a verifier filters generated samples so that only high-quality synthetic data are reused for training. This paper makes the verifier itself the object of analysis. When the verifier sees only a small, fragmented, and biased slice of the target distribution, selection can repeatedly reward samples near that local slice and remove globally relevant tail modes that future generators need.

The motivating setting is a low-resource data-silo environment. A hospital consortium, bank, or proprietary institution may evaluate synthetic samples against its own limited reference data because raw data cannot be pooled. Selection then becomes a confirmation-bias mechanism: samples close to the local view are retained, while rare but valid modes are pruned away. Low-resource communities are especially vulnerable: tail regions are already weakly represented before synthetic augmentation begins, so local filtering can turn scarcity into persistent coverage loss.

![Teaser: local selection bias narrows recursive synthetic data, while collaborative Wasserstein verification preserves diversity](/papers/model-collapse/teaser.webp)

## Method

The paper first formalizes biased top-alpha selection under Gaussian modeling and connects it to variance collapse across recursive generations. It then proposes collaborative evaluation methods that replace a single local verifier with distributional proxies computed across parties without raw-data exchange. Sample scores reflect fit to a proxy for the global target distribution, combining information beyond any single local reference set.

Two schemes are described:

- **Scheme I**, collaborative geodesic interpolation, constructs proxy measures along Wasserstein geodesics between synthetic and local real distributions;
- **Scheme II**, collaborative Wasserstein barycenter estimation, computes a reusable barycenter proxy for the collective reference distribution.

Both schemes use Wasserstein-gradient-based sample scoring, so the synthetic pool is evaluated against a multi-party distributional reference rather than one biased silo.

## Key takeaways

- **Data filtering is not automatically protective.** A verifier with limited local data may retain familiar samples while rejecting rare but valid modes.
- **Selection affects future generations.** Repeated filtering changes the data available to subsequent training rounds and can amplify existing bias.
- **Collaborative evaluation can broaden the reference distribution.** Wasserstein proxies combine information from multiple parties without exchanging their raw samples.
- **Tail coverage deserves particular attention.** In low-resource or underrepresented domains, local filtering can turn limited coverage into a persistent loss of diversity.

## Results

The manuscript reports DDPM-style recursive image-generation experiments on CIFAR-10, STL-10, and CelebA. Baselines include Random selection, K-means, CenterMatch, and CovMatch. Under non-IID or locally skewed references, local-selection baselines can fall behind random selection, while the collaborative schemes better preserve both sample quality and mode coverage.

When real-data coverage is scarce or fragmented, tail modes may already be difficult to observe. Local-reference selection can then confuse rare but valid samples with low-quality generations, systematically suppressing underrepresented regions of the target distribution. An appendix experiment with a topic-local LLM verifier makes the same point semantically: filtering against a narrow local topic can reduce held-out topic coverage rather than protect it.

## Placement

This work belongs to [Synthetic Data](./Synthetic_Data_and_Model_Collapse.md), [Synthetic Data](./Synthetic_Data.md), [Recursive Synthetic Data Training](./Recursive_Synthetic_Data_Training.md), [Data Selection](./Data_Selection.md), [Sample Selection Bias](./Sample_Selection_Bias.md), [Data Silos](./Data_Silos.md), [Collaborative Evaluation](./Collaborative_Evaluation.md), and [Wasserstein Geometry](./Wasserstein_Geometry.md). It is the synthetic-data counterpart to Qiao's unlearning papers: instead of asking how to remove data after training, it asks how selection and verification shape the data stream before future training. The low-resource emphasis also connects the paper to the social side of model collapse: distributional tail loss can correspond to the loss of culturally, linguistically, or institutionally underrepresented content.
