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
modified: '2026-12-26T13:34:25.276Z'
content_hash: 'sha256:23603d14ee70d593631256ad30fa31328ea243667a8824e66ad7987a10d75c0e'
reviewed_at: '2026-12-26T13:35:40.381Z'
review_due: '2027-12-26'
language: en
lifecycle:
  status: confirmed
  confidence: 0.95
  review: on venue/status change
  retention: long-lived semantic memory
  reviewedAt: '2026-12-26T13:35:40.381Z'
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
A filter can make today’s synthetic dataset look more consistent while making tomorrow’s model less diverse. When the filter has seen few real examples, it may repeatedly reject rare but valid samples. The authors study how this [selection bias](./Sample_Selection_Bias.md) can accelerate [model collapse](./Model_Collapse.md) and test whether a shared reference helps.

The paper by **[Xinbao Qiao](./Xinbao_Qiao.md)**, Xianglong Du, Wei Liu, Jingqi Zhang, Peihua Mai, Meng Zhang, and Yan Pang was accepted at ICML 2026.

![ICML 2026 poster for When Sample Selection Bias Precipitates Model Collapse](/papers/model-collapse/poster.webp)

## Overview

In recursive training, each model generates examples for its successor. A single rejection changes one batch. A recurring preference for familiar examples can change what every subsequent model learns to generate.

Consider a hospital that evaluates generated images against its own records. A condition rarely seen there may be common elsewhere. If the hospital cannot pool records with other sites, a low score may reflect a gap in local experience. The loss of coverage can be particularly severe for populations already underrepresented in the data.

![Teaser: local selection bias narrows recursive synthetic data, while collaborative Wasserstein verification preserves diversity](/papers/model-collapse/teaser.webp)

## Method

In a Gaussian model, the authors show how repeatedly keeping the highest-scoring fraction of samples can shrink the variance of the generated distribution. They then use [Wasserstein geometry](./Wasserstein_Geometry.md) to construct a broader reference without exchanging raw observations.

The two methods differ in how they combine local information.

- **Scheme I, collaborative geodesic interpolation,** constructs intermediate distributions along Wasserstein geodesics between the synthetic distribution and local real distributions.
- **Scheme II, collaborative barycenter estimation,** computes a shared Wasserstein barycenter that sites can reuse across evaluations.

Both methods score individual examples using Wasserstein gradients. The reference approximates the target population to the extent that the participating sites cover it.

## Key takeaways

- **Data filtering is not automatically protective.** In the experiments, a locally biased filter could lose more diversity than random selection.
- **A generation can inherit the previous filter’s blind spots.** If a valid group disappears from training, the next generator has fewer chances to reproduce it.
- **Quality and coverage need separate checks.** A collection of plausible images may still omit entire groups.
- **The sites contributing evidence matter.** A shared reference can help recover examples that are rare locally but represented elsewhere.

## Results

The manuscript reports DDPM-style recursive image-generation experiments on CIFAR-10, STL-10, and CelebA. Baselines include Random selection, K-means, CenterMatch, and CovMatch. Under non-IID or locally skewed references, local-selection baselines can fall behind random selection, while the collaborative schemes better preserve both sample quality and mode coverage.

In an appendix experiment, a language model filtered text using a narrow set of topics as its reference. Coverage fell on topics held out from that set, illustrating a similar risk for text.

## Placement

The study concerns [synthetic data and model collapse](./Synthetic_Data_and_Model_Collapse.md). During [recursive training](./Recursive_Synthetic_Data_Training.md), [selection](./Data_Selection.md) determines which [generated examples](./Synthetic_Data.md) teach the next model. With [isolated datasets](./Data_Silos.md), [collaborative evaluation](./Collaborative_Evaluation.md) offers a way to check whether a local judgment holds across sites. The stakes are especially high when missing examples represent a language, culture, or institution that is already poorly covered.
