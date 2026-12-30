---
type: publication
title: When Sample Selection Bias Precipitates Model Collapse
description: >-
  Filtering synthetic data can accelerate model collapse when each site
  repeatedly rejects valid examples that are rare locally.
tags:
  - en
  - publication
  - paper
  - accepted
  - icml-2026
  - synthetic-data
timestamp: '2026-06-02T22:56:50+08:00'
modified: '2026-12-30T14:02:35.246Z'
content_hash: 'sha256:b26f2b74a817f369ab21f67cfc4b0c8209b23c90d8a1c5e6854f8b5e759847ad'
reviewed_at: '2026-12-30T14:03:00.317Z'
review_due: '2027-12-30'
language: en
lifecycle:
  status: confirmed
  confidence: 0.95
  review: on venue/status change
  retention: long-lived semantic memory
  reviewedAt: '2026-12-30T14:03:00.317Z'
  reviewDue: '2027-12-30'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:When_Sample_Selection_Bias_Precipitates_Model_Collapse'
  chunking: markdown-heading-v1
source_ids:
  - src-03bf1b2f9af65762
  - src-766234e11681dad2
  - src-94b169d5c233e588
  - src-9c87e838427e2bfd
source_path: wiki/When_Sample_Selection_Bias_Precipitates_Model_Collapse.md
---
When data distributions differ across sites, local filters can repeatedly discard samples from the tails of the global distribution and accelerate [model collapse](./Model_Collapse.md). The authors analyze how this bias compounds during recursive training and construct shared Wasserstein reference distributions without pooling raw data. In image experiments, these references helped preserve diversity across generations.

*Authors*  **[Xinbao Qiao](./Xinbao_Qiao.md)**, Xianglong Du, Wei Liu, Jingqi Zhang, Peihua Mai, Meng Zhang, Yan Pang.

![ICML 2026 poster for When Sample Selection Bias Precipitates Model Collapse](/papers/model-collapse/poster.webp)

## Overview

Consider a hospital screening synthetic images against its own records. A condition seldom seen there may be common at another hospital. Rejecting those images reduces the number of examples available to the next model, which may then generate even fewer of them. This is one way [selection bias](./Sample_Selection_Bias.md) can accumulate across generations.

![Teaser: local selection bias narrows recursive synthetic data, while collaborative Wasserstein verification preserves diversity](/papers/model-collapse/teaser.webp)

## Method

In a Gaussian model, repeatedly keeping the highest-scoring fraction of samples can shrink the variance of the generated distribution. To broaden the reference data, the authors combine evidence from several sites using [Wasserstein geometry](./Wasserstein_Geometry.md).

One strategy interpolates between the generated distribution and each site’s reference. The other constructs a shared [barycenter](./Distributed_Wasserstein_Barycenter.md) that the sites can reuse. Both score individual samples without pooling the original records.

## Results

In the CIFAR-10 and STL-10 experiments, filters that helped when the reference data were representative could perform worse than random selection when each site saw a different mix of examples. The collaborative methods retained more of the variety in the data under these conditions. The size of the effect varied across datasets, including CelebA.[^selection]

An additional text experiment used a reference set restricted to technology. A filter based on similarity to that set reduced coverage of topics outside it.

## Key takeaways

- **Selection bias and diversity loss** Comparing a filter with random selection can reveal whether the filter itself is speeding up the loss of rare examples.
- **Sample quality and distribution coverage** Every retained image can look plausible even when an entire category is missing.
- **Limits of a shared reference** Pooling evidence helps only to the extent that participating sites cover the missing cases.

## Related research

In [recursive training](./Recursive_Synthetic_Data_Training.md), the output of one model supplies data for the next. With [collaborative evaluation](./Collaborative_Evaluation.md), observations from several sites help determine which examples enter the next round of training.

[^selection]: [Paper](https://arxiv.org/abs/2606.13732), Figure 4, Table 2 and Figure 9.
