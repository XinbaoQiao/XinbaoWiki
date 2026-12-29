---
type: publication
title: 'DynFrs: An Efficient Framework for Machine Unlearning in Random Forest'
description: >-
  DynFrs can process several deletions with one branch repair while preserving
  the distribution of a forest retrained on the remaining data.
tags:
  - en
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T21:39:01+08:00'
modified: '2026-12-29T09:04:49.235Z'
content_hash: 'sha256:32977c209ec7a28f31a7c8420c787291f524f967461845df040450378dd8f00a'
reviewed_at: '2026-12-29T09:06:14.704Z'
review_due: '2027-03-29'
name: 'DynFrs: An Efficient Framework for Machine Unlearning in Random Forest'
summary: >-
  DynFrs can process several deletions with one branch repair while preserving
  the distribution of a forest retrained on the remaining data.
dates: 24-28 April 2025
authors:
  - Shurong Wang
  - Zhuoyang Shen
  - Xinbao Qiao
  - Tongning Zhang
  - Meng Zhang
venue: ICLR 2025
location: 'Singapore EXPO, Singapore'
year: 2025
status: ICLR 2025 poster
publication_type: Conference paper
links:
  - label: ICLR 2025 conference
    url: 'https://iclr.cc/Conferences/2025'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=nsCOeCLR8e'
  - label: arXiv
    url: 'https://arxiv.org/abs/2410.01588'
  - label: Code
    url: 'https://github.com/shurongwang/DynFrs'
paper_highlight:
  tldr: >-
    Several deletions can force a random forest to rebuild the same branch
    repeatedly. DynFrs limits which trees see each record and defers repairs
    until a prediction needs the branch. This saves repeated work while matching
    the distribution of retraining, though the next query may take longer.
  image: /papers/dynfrs/overview.webp
  image_alt: >-
    A deletion marks the affected part of a tree. A later query triggers
    reconstruction only if its path reaches a marked node.
  width: 1008
  height: 252
  poster:
    image: /papers/dynfrs/poster-preview.webp
    image_alt: Conference paper poster.
    width: 1200
    height: 675
  figures:
    - image: /papers/dynfrs/complexity-guarantees.webp
      image_alt: DynFrs training and update complexity guarantees (Theorems 2 and 3).
      width: 1800
      height: 947
    - image: /papers/dynfrs/overview.webp
      image_alt: Lazy-tag strategy for deferred subtree rebuilding.
      width: 1008
      height: 252
    - image: /papers/dynfrs/figure-2.webp
      image_alt: >-
        Predictive accuracy for different tree-subsampling proportions (Figure
        2).
      width: 889
      height: 702
research_parent: Machine_Unlearning
---
Deleting a training record can change a split near the root of a decision tree and require rebuilding the entire subtree. **DynFrs** limits how many trees train on each record and combines successive edits to a subtree into one repair on demand. The updated forest has the same distribution as a forest retrained on the remaining data.

*Authors*  Shurong Wang, Zhuoyang Shen, **[[Xinbao_Qiao|Xinbao Qiao]]**, Tongning Zhang, Meng Zhang.

![ICLR 2025 poster for DynFrs](/papers/dynfrs/poster.webp)

## Overview

A [[Random_Forest|random forest]] combines the predictions of many trees. Each tree learns rules for splitting records into groups. Removing one record may change a split, and the new rule can send other records down a different path.

The trees also depend on random choices made during training. For **exact unlearning**, the updated forest must follow the same probability distribution as a forest trained from scratch on the remaining records. Two runs need not produce identical trees.

## Method

DynFrs assigns each example to a fixed fraction of the trees and samples candidate splits at each node. A deletion can affect only the trees that received the record.

If a split must change, the algorithm can mark that part of the tree for repair. Several changes can accumulate at the same marked node before a query reaches it. The system can then rebuild the branch once using the current data.

![DynFrs lazy-tag strategy](/papers/dynfrs/lazy-tags.webp)

## Results

With deferred rebuilding disabled, DynFrs processed sequential deletions 22 to 523 times as fast as DaRE across the reported comparisons. The authors evaluated deferred rebuilding separately in streams of insertions, deletions and queries.[^forest]

In one Higgs experiment with 25 threads, the stream contained 500,000 insertions, 500,000 deletions and one million queries. Insertions and deletions took about 0.12 milliseconds each on average. Queries took about 1.22 milliseconds because a prediction could trigger a repair.

## Key takeaways

- **Scope of local updates** Restricting which trees receive a record during training limits the work that a later deletion can trigger.
- **Deletion and prediction latency** Deferring a repair can save repeated work. Measuring only deletion time misses the cost paid by a later query.

## Related research

[[Machine_Unlearning|Machine unlearning]] depends on how a model represents its training data. DynFrs repairs tree structures. [[Hessian_Free_Online_Certified_Unlearning|Online certified unlearning]] estimates changes to the parameters of a differentiable model.

[^forest]: [Full paper](https://arxiv.org/abs/2410.01588), Section 5 and Table 13, scenario 2.
