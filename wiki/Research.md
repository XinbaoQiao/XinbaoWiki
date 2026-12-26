---
type: Research overview
title: Research
description: >-
  AI and networks, data-centric machine learning, and the evidence behind model
  decisions.
tags:
  - en
  - research
  - overview
  - research-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T12:11:21.804Z'
content_hash: 'sha256:7d2e06a12363b900abc5ae61e71a8c2ae0d21edd8a7e1b003fa44f65f1a70899'
reviewed_at: '2026-12-26T12:11:35.372Z'
review_due: '2027-03-26'
name: Research
summary: >-
  AI and networks, data-centric machine learning, and the evidence behind model
  decisions.
occupation: Research overview
show_summary: false
---
Xinbao Qiao studies how communication limits and the choice of training examples shape what models learn from data spread across devices and institutions.

## Research areas

1. **[[AI_and_Networks|AI and networks]]** What must devices exchange to [[Distributed_Learning|train a model]] or [[Collaborative_Evaluation|evaluate samples together]] when bandwidth is limited?
2. **[[Data_Centric_Machine_Learning|Data-centric ML]]** How do [[Synthetic_Data_and_Model_Collapse|generation]], [[Data_Selection|selection and weighting]] and [[Machine_Unlearning|deletion]] change what a model learns?

## When local evidence is incomplete

The two areas meet in synthetic data verification. A local filter may reject a valid example simply because it looks unfamiliar. Repeating that decision over many rounds can make rare cases disappear. Qiao and his coauthors studied [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|how selection bias leads to model collapse]] and how a broader reference can help.

A related problem is how to build that reference. In [[Decentralized_Free_Support_Wasserstein_Barycenter|decentralized barycenter computation]], neighboring devices exchange the positions of representative points. Each device keeps its original observations.

## Reliability across tasks

[[Trustworthy_AI|Trustworthy AI]] concerns how to judge the outcome of these decisions. After a deletion, how close is the updated model to one trained without that record? For a language model, what evidence justifies changing an answer? Work on [[LLM_Reliability|language model reliability]] examines both [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|patterns inferred from noise]] and [[EviCon|the influence of another model’s advice]].

[[Projects|Research projects]] · [[Publications|Publications by year]]
