---
type: Research concept
title: Interpretability
description: >-
  An explanation can be tested by changing a feature or training example and
  checking whether the prediction changes as expected.
tags:
  - en
  - research
  - concept
  - research-concept
  - llm
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-27T13:43:31.265Z'
content_hash: 'sha256:bba20e4e3e9a0e0310e79ae9f39b63858e1bd5b917a05b0560bc426f3ecf152f'
reviewed_at: '2026-12-27T13:46:48.511Z'
review_due: '2027-06-25'
name: Interpretability
summary: >-
  An explanation can be tested by changing a feature or training example and
  checking whether the prediction changes as expected.
occupation: Research concept
research_parent: Trustworthy_AI
show_summary: false
---
**Interpretability** concerns the evidence behind a model’s decisions. [[Xinbao_Qiao|Xinbao Qiao]] studies two sources of information about a prediction. One is the set of examples used during training. The other is the set of internal features active as the model processes an input.

## Training data attribution

Data attribution relates a prediction to the training examples that influenced it. Researchers can use those estimates to trace recurring errors in an audit of [[Trustworthy_AI|model reliability]] or to revise the training set in [[Data_Centric_Machine_Learning|Data-Centric Machine Learning]].

## Attribution tests through data changes

One test of an attribution is to change the weight of a record and compare the observed effect with an estimate from [[Influence_Functions|influence functions]]. His work on [[Hessian_Free_Online_Certified_Unlearning|certified removal]] and [[Soft_Weighted_Machine_Unlearning|sample reweighting]] examines changes to model parameters or predictions after such interventions.

In the community judgment task in the [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|illusory pattern perception study]], the researchers used sparse autoencoders to identify internal features associated with the models’ choices. After an intervention on a group of features, all three open models chose the less frequently described community more often. The experiment tested the group’s effect and leaves each feature’s contribution unresolved.
