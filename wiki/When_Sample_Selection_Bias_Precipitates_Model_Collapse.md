---
type: publication
title: When Sample Selection Bias Precipitates Model Collapse
description: >-
  Biased local verification can accelerate model collapse. Shared Wasserstein
  reference distributions help preserve diversity across generations.
tags:
  - en
  - publication
  - paper
  - accepted
  - icml-2026
  - synthetic-data
timestamp: '2026-06-02T22:56:50+08:00'
modified: '2026-12-27T14:25:16.731Z'
content_hash: 'sha256:e48316561cf38924e5982a85be53fdaddde2ae2c72d6bc68b54c228408401eb3'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-12-27'
name: When Sample Selection Bias Precipitates Model Collapse
summary: >-
  Biased local verification can accelerate model collapse. Shared Wasserstein
  reference distributions help preserve diversity across generations.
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
    Filtering synthetic data against a biased local reference can repeatedly
    exclude rare but valid samples. The paper characterizes the resulting loss
    of diversity in a Gaussian model and constructs Wasserstein reference
    distributions across sites. In image experiments, these shared references
    mitigated diversity loss during recursive training.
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
When data distributions differ across sites, local filters can repeatedly discard samples from the tails of the global distribution and accelerate [[Model_Collapse|model collapse]]. The authors analyze how this bias compounds during recursive training and construct shared Wasserstein reference distributions without pooling raw data. In image experiments, these references helped preserve diversity across generations.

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
