---
type: publication
title: When Sample Selection Bias Precipitates Model Collapse
description: >-
  Filtering out rare examples over successive rounds of training on synthetic
  data can accelerate model collapse.
tags:
  - en
  - publication
  - paper
  - accepted
  - icml-2026
  - synthetic-data
timestamp: '2026-06-02T22:56:50+08:00'
modified: '2026-12-27T06:48:21.939Z'
content_hash: 'sha256:83237f5948e1d4182f8c68f56c9b5dccddb5c68e6c7bb00a0ea8344542a4be6c'
reviewed_at: '2026-12-27T06:48:45.821Z'
review_due: '2027-12-27'
name: When Sample Selection Bias Precipitates Model Collapse
summary: >-
  Filtering out rare examples over successive rounds of training on synthetic
  data can accelerate model collapse.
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
    A filter trained on a limited set of real examples can reject valid samples
    that are rare locally. When each new model learns from the survivors, entire
    categories can disappear. Using evidence from several sites helped preserve
    diversity in the image experiments.
  image: /papers/model-collapse/overview.webp
  image_alt: >-
    Each site contributes information about its local distribution. The shared
    reference gives the filter a broader basis for evaluating new examples.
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
A filter may reject an accurate image simply because it looks unfamiliar. If each generation of a model learns from the images that pass the filter, a group that was rare to begin with can disappear. In the authors’ experiments, filtering against a biased reference set sometimes accelerated [[Model_Collapse|model collapse]].

*Authors*  **[[Xinbao_Qiao|Xinbao Qiao]]**, Xianglong Du, Wei Liu, Jingqi Zhang, Peihua Mai, Meng Zhang, Yan Pang.

![ICML 2026 poster for When Sample Selection Bias Precipitates Model Collapse](/papers/model-collapse/poster.webp)

## Overview

Consider a hospital screening synthetic images against its own records. A condition seldom seen there may be common at another hospital. Rejecting those images reduces the number of examples available to the next model, which may then generate even fewer of them. This is one way [[Sample_Selection_Bias|selection bias]] can accumulate across generations.

![Teaser: local selection bias narrows recursive synthetic data, while collaborative Wasserstein verification preserves diversity](/papers/model-collapse/teaser.webp)

## Method

In a Gaussian model, repeatedly keeping the highest-scoring fraction of samples can shrink the variance of the generated distribution. To broaden the reference data, the authors combine evidence from several sites using [[Wasserstein_Geometry|Wasserstein geometry]].

One strategy interpolates between the generated distribution and each site’s reference. The other constructs a shared [[Distributed_Wasserstein_Barycenter|barycenter]] that the sites can reuse. Both score individual samples without pooling the original records.

## Results

In the CIFAR-10 and STL-10 experiments, filters that helped when the reference data were representative could perform worse than random selection when each site saw a different mix of examples. The collaborative methods retained more of the variety in the data under these conditions. The size of the effect varied across datasets, including CelebA.[^selection]

An additional text experiment used a reference set restricted to technology. A filter based on similarity to that set reduced coverage of topics outside it.

## Key takeaways

- **Selection bias and diversity loss** Comparing a filter with random selection can reveal whether the filter itself is speeding up the loss of rare examples.
- **Sample quality and distribution coverage** Every retained image can look plausible even when an entire category is missing.
- **Limits of a shared reference** Pooling evidence helps only to the extent that participating sites cover the missing cases.

## Related research

In [[Recursive_Synthetic_Data_Training|recursive training]], the output of one model supplies data for the next. With [[Collaborative_Evaluation|collaborative evaluation]], observations from several sites help determine which examples enter the next round of training.

[^selection]: [Paper](https://arxiv.org/abs/2606.13732), Figure 4, Table 2 and Figure 9.
