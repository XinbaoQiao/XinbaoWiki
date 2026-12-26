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
modified: '2026-12-26T12:02:04.263Z'
content_hash: 'sha256:579649b1407b22e5db8945c033c28f0cfb5fdf1c67897e29305d98c516ace5c8'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
name: Interpretability
summary: Understanding model behavior and the influence of training data.
occupation: Research concept
research_parent: Trustworthy_AI
show_summary: false
---
**Interpretability** refers to methods that help people understand why a model behaves the way it does. Qiao's related research focuses on data influence, error diagnosis, and explanations that support trustworthiness decisions.

## Which examples shaped a prediction?

Interpretability is a supporting topic for [[Trustworthy_AI|Trustworthy AI]] and [[Data_Centric_Machine_Learning|data-centric machine learning]]. A model can be accurate but still difficult to audit. If a researcher can explain which examples, groups, or synthetic-data processes caused a behavior, then the next action can be data selection, unlearning, correction, or collaborative evaluation. Interpretability therefore links explanation to intervention.

## Testing an attribution by changing the data

Qiao uses [[Influence_Functions|influence functions]] and unlearning to study how data changes affect model behavior. [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] and [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure]] both rely on understanding how data changes affect model parameters or predictions. The synthetic-data line also needs interpretability in a broader sense: when model collapse occurs, the research asks what process caused the degeneration and how distributed parties can detect it. The NeurIPS 2026 paper [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] uses sparse autoencoders to analyze internal features associated with illusory pattern perception and unsupported relational inference.

## See also

- [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models]]
- [[Influence_Functions]]
- [[Trustworthy_AI]]
- [[Machine_Unlearning]]
- [[Data_Centric_Machine_Learning|data-centric machine learning]]
