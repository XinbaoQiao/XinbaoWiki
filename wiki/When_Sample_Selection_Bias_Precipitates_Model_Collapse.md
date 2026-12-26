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
name: When Sample Selection Bias Precipitates Model Collapse
summary: >-
  ICML 2026 paper on how limited local data can lead a verifier to reject rare
  but valid examples across generations of training.
occupation: ICML 2026 paper
dates: 6-11 July 2026
authors:
  - Xinbao Qiao
  - Xianglong Du
  - Wei Liu
  - Jingqi Zhang
  - Peihua Mai
  - Meng Zhang
  - Yan Pang
venue: ICML 2026
location: 'COEX Convention & Exhibition Center, Seoul, South Korea'
year: 2026
status: accepted
publication_type: Conference paper
links:
  - label: OpenReview
    url: 'https://openreview.net/forum?id=FFXvnzM254'
  - label: arXiv
    url: 'https://arxiv.org/abs/2606.13732'
  - label: Code
    url: >-
      https://github.com/XinbaoQiao/When-Sample-Selection-Bias-Precipitates-Model-Collapse
  - label: ICML 2026 conference
    url: 'https://icml.cc/Conferences/2026'
paper_highlight:
  tldr: >-
    Filtering synthetic data can accelerate model collapse when a verifier sees
    only a small, biased reference set. Collaborative Wasserstein proxies
    combine distributional evidence across data silos without sharing raw
    samples, helping preserve diversity in recursive training.
  image: /papers/model-collapse/overview.webp
  image_alt: >-
    Iterative Wasserstein barycenter construction across distributed reference
    distributions.
  width: 1800
  height: 1626
  poster:
    image: /papers/model-collapse/poster-preview.webp
    image_alt: Conference paper poster.
    width: 1200
    height: 600
  figures:
    - image: /papers/model-collapse/theorem-1.webp
      image_alt: >-
        Selection bias precipitates collapse: Theorem 1 in its original
        typesetting.
      width: 1049
      height: 653
    - image: /papers/model-collapse/overview.webp
      image_alt: Collaborative Wasserstein barycenter construction.
      width: 1800
      height: 1626
    - image: /papers/model-collapse/figure-1.webp
      image_alt: >-
        Multivariate Gaussian model collapse under biased sample selection
        (Figure 1).
      width: 840
      height: 658
research_parent: Synthetic_Data_and_Model_Collapse
---
A filter can make today’s synthetic dataset look more consistent while making tomorrow’s model less diverse. When the filter has seen few real examples, it may repeatedly reject rare but valid samples. The authors study how this [[Sample_Selection_Bias|selection bias]] can accelerate [[Model_Collapse|model collapse]] and test whether a shared reference helps.

The paper by **[[Xinbao_Qiao|Xinbao Qiao]]**, Xianglong Du, Wei Liu, Jingqi Zhang, Peihua Mai, Meng Zhang, and Yan Pang was accepted at ICML 2026.

![ICML 2026 poster for When Sample Selection Bias Precipitates Model Collapse](/papers/model-collapse/poster.webp)

## Overview

In recursive training, each model generates examples for its successor. A single rejection changes one batch. A recurring preference for familiar examples can change what every subsequent model learns to generate.

Consider a hospital that evaluates generated images against its own records. A condition rarely seen there may be common elsewhere. If the hospital cannot pool records with other sites, a low score may reflect a gap in local experience. The loss of coverage can be particularly severe for populations already underrepresented in the data.

![Teaser: local selection bias narrows recursive synthetic data, while collaborative Wasserstein verification preserves diversity](/papers/model-collapse/teaser.webp)

## Method

In a Gaussian model, the authors show how repeatedly keeping the highest-scoring fraction of samples can shrink the variance of the generated distribution. They then use [[Wasserstein_Geometry|Wasserstein geometry]] to construct a broader reference without exchanging raw observations.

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

The study concerns [[Synthetic_Data_and_Model_Collapse|synthetic data and model collapse]]. During [[Recursive_Synthetic_Data_Training|recursive training]], [[Data_Selection|selection]] determines which [[Synthetic_Data|generated examples]] teach the next model. With [[Data_Silos|isolated datasets]], [[Collaborative_Evaluation|collaborative evaluation]] offers a way to check whether a local judgment holds across sites. The stakes are especially high when missing examples represent a language, culture, or institution that is already poorly covered.
