---
type: Research concept
title: Interpretability
description: Understanding model behavior and the influence of training data.
tags:
  - en
  - research
  - concept
  - research-concept
  - llm
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-26T20:18:55.558Z'
content_hash: 'sha256:17b22a1c56c47fc766fb5d6a7c24596c5d758cfe34c6ab9d00685d61bccfaf2a'
reviewed_at: '2026-12-26T20:20:48.972Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T20:20:48.972Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Interpretability'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Interpretability.md
---
**Interpretability** refers to methods that help people understand why a model behaves the way it does. Qiao's related research focuses on data influence, error diagnosis, and explanations that support trustworthiness decisions.

## Training data attribution

Data attribution relates a prediction to the training examples that influenced it. Researchers can use those estimates to trace recurring errors in an audit of [model reliability](./Trustworthy_AI.md) or to revise the training set in [Data-Centric Machine Learning](./Data_Centric_Machine_Learning.md).

## Attribution tests through data changes

One test of an attribution is to change the weight of a record and compare the observed effect with an estimate from [influence functions](./Influence_Functions.md). Qiao’s work on [certified removal](./Hessian_Free_Online_Certified_Unlearning.md) and [sample reweighting](./Soft_Weighted_Machine_Unlearning.md) examines changes to model parameters or predictions after such interventions.

A separate study of [illusory pattern perception](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) used sparse autoencoders to identify internal features associated with unsupported inferences. When the authors intervened on a set of features in three models, all three chose the less frequently described community more often. The intervention tested the effect of those features as a group.
