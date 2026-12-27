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
modified: '2026-12-27T11:36:31.715Z'
content_hash: 'sha256:24d2c452011719864363c946b08fa2b7708ce7d69ceade537217367f39e6abd5'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
name: Interpretability
summary: Understanding model behavior and the influence of training data.
occupation: Research concept
research_parent: Trustworthy_AI
show_summary: false
---
**Interpretability** refers to methods that help people understand why a model behaves the way it does. [[Xinbao_Qiao|Xinbao Qiao]] studies how to trace errors in a model’s predictions to the training examples that influenced them.

## Training data attribution

Data attribution relates a prediction to the training examples that influenced it. Researchers can use those estimates to trace recurring errors in an audit of [[Trustworthy_AI|model reliability]] or to revise the training set in [[Data_Centric_Machine_Learning|Data-Centric Machine Learning]].

## Attribution tests through data changes

One test of an attribution is to change the weight of a record and compare the observed effect with an estimate from [[Influence_Functions|influence functions]]. His work on [[Hessian_Free_Online_Certified_Unlearning|certified removal]] and [[Soft_Weighted_Machine_Unlearning|sample reweighting]] examines changes to model parameters or predictions after such interventions.

A separate study of [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|illusory pattern perception]] used sparse autoencoders to identify internal features associated with unsupported inferences. When the authors intervened on a set of features in three models, all three chose the less frequently described community more often. The intervention tested the effect of those features as a group.
