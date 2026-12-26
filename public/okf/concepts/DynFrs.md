---
type: publication
title: 'DynFrs: An Efficient Framework for Machine Unlearning in Random Forest'
description: ICLR 2025 paper on efficient machine unlearning for random forests.
tags:
  - en
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T21:39:01+08:00'
modified: '2026-12-26T13:34:25.232Z'
content_hash: 'sha256:f7d4b545e8a8481aaadc24a43b7e0650a3dd92469c88ecbb21d94fb7f75bdade'
reviewed_at: '2026-12-26T13:35:40.368Z'
review_due: '2027-03-26'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.368Z'
  reviewDue: '2027-03-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:DynFrs'
  chunking: markdown-heading-v1
source_ids:
  - src-19cdc04d387acf77
  - src-3234eea5652932e1
  - src-508cc93a8723d9eb
  - src-da17eb3884244bd3
source_path: wiki/DynFrs.md
---
When a training record leaves a random forest, only some trees have seen it. **DynFrs** limits that set of trees and postpones repairs until a prediction needs them. The aim is to serve requests quickly while matching the distribution of forests that retraining on the remaining data would produce.

The paper by Shurong Wang, Zhuoyang Shen, **[Xinbao Qiao](./Xinbao_Qiao.md)**, Tongning Zhang, and Meng Zhang was accepted at ICLR 2025.

![ICLR 2025 poster for DynFrs](/papers/dynfrs/poster.webp)

## Overview

A record can influence which feature splits a node in a [random forest](./Random_Forest.md). Removing the record can therefore change the paths taken by other examples. Trees have discrete splits, so the gradient corrections used in many other models do not directly apply.

An online system interleaves additions, removals and predictions. To support exact [machine unlearning](./Machine_Unlearning.md), it must account for the randomness of training when deciding which trees to update and when to rebuild them.

## Method

Three choices determine how much work each request creates.

- **OCC(q)**, a tree-subsampling rule that places each training sample in only `ceil(qT)` of `T` trees;
- **LZY**, a lazy-tag mechanism that postpones subtree reconstruction until a later query actually traverses the affected path;
- **ERT**, an Extremely Randomized Tree base learner, chosen because randomized split candidates make the structure less sensitive to local sample changes.

![DynFrs lazy-tag strategy](/papers/dynfrs/lazy-tags.webp)

## Key takeaways

- **Exact unlearning can be a data-structure problem.** The test is whether the updated forest has the same distribution as a fresh forest trained without the record.
- **A record’s reach determines the scope of a repair.** Restricting how many trees see each example limits how many can require an update.
- **A fast deletion can shift work to a later prediction.** Measuring both operations in a mixed stream shows how often queries pay for deferred repairs.

## Results

The OpenReview paper reports that DynFrs achieves orders-of-magnitude faster unlearning than existing random-forest unlearning methods while preserving or improving predictive accuracy. In the PDF, the authors report a 4000 to 1,500,000 times speedup relative to naive retraining, a 22 to 523 times speedup relative to DaRE in sequential unlearning, and online mixed-stream latency of about 0.12 ms for modification requests and 1.3 ms for querying requests on a large-scale dataset.

The authors evaluate both sequential requests and batches of deletions. Tree subsampling bounds the number of trees touched per example, while lazy tags allow several changes to accumulate before a query needs a rebuilt subtree.

## Placement

For [machine unlearning](./Machine_Unlearning.md), the structure of a [random forest](./Random_Forest.md) makes it possible to localize repairs. [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md) instead estimates changes to a differentiable model from its training trajectory. Both raise a question for [trustworthy AI](./Trustworthy_AI.md) about how closely an updated model must resemble a retrained one.
