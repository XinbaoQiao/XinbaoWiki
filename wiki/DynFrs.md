---
type: publication
title: 'DynFrs: An Efficient Framework for Machine Unlearning in Random Forest'
description: >-
  After a record is deleted, DynFrs can defer rebuilding affected branches of a
  random forest until a prediction needs them.
tags:
  - en
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T21:39:01+08:00'
modified: '2026-12-27T06:42:57.121Z'
content_hash: 'sha256:e8cabb7083ec86d5754f3f31aab2d2b319d9bdaf535a3c6f9f43cca98248de06'
reviewed_at: '2026-12-27T06:43:39.315Z'
review_due: '2027-03-27'
name: 'DynFrs: An Efficient Framework for Machine Unlearning in Random Forest'
summary: >-
  After a record is deleted, DynFrs can defer rebuilding affected branches of a
  random forest until a prediction needs them.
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
    A deletion can change the branching decisions of a random forest. DynFrs
    assigns each record to a limited set of trees and marks affected branches
    for repair. Deferring work until a query reaches a branch can make deletions
    faster while shifting some cost to prediction.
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
Deleting a training record can change the first decision in a tree and every branch below it. **DynFrs** limits how many trees see each record. In a stream of updates and predictions, it can also wait to rebuild an affected branch until a prediction needs it.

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
