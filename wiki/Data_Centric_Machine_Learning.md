---
type: Research topic
title: Data Centric ML
description: >-
  How selecting, weighting, and correcting training examples changes model
  behavior.
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T05:15:43.558Z'
content_hash: 'sha256:8259b16fb776ab8b791a441ece76eb80edc3cd6f648ce9f6885b44bfbda90d84'
reviewed_at: '2026-12-26T05:16:17.711Z'
review_due: '2027-06-24'
name: Data Centric ML
summary: >-
  How selecting, weighting, and correcting training examples changes model
  behavior.
aliases:
  - Data-Centric Machine Learning
occupation: Research topic
image: /topics/data-centric-ml.webp?v=5763eb4c7aaa
image_alt: >-
  A magnifying glass highlights a sample on the curved boundary between teal
  circles and orange triangles.
image_caption: >-
  Inside the lens, larger marks mean higher sample weights. Hollow marks have
  zero weight.
---
**Data Centric ML**, or data-centric machine learning, studies how changes to data can improve model behavior, treating data alongside model architecture as a central focus of improvement. The relevant operations include selection, pruning, weighting, deletion, synthesis, and cross-party evaluation.

## Introduction

Data-centric ML studies interventions made through data operations. Some operations happen after training, such as deletion and reweighting; others happen before or during training, such as pruning, synthetic-data filtering, and cross-silo evaluation.

## Research context

Data-centric ML connects Qiao's earlier machine-unlearning work with his current [[AI_and_Networks|AI and networks]] direction. Research on [[Data_Selection|data selection]], [[Sample_Selection_Bias|sample selection bias]], [[Synthetic_Data|synthetic data]], [[Machine_Unlearning|machine unlearning]], and [[Collaborative_Evaluation|collaborative evaluation]] examines how a model changes when the data process changes.

## Publications

| Paper | Venue/status |
| --- | --- |
| [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] | ICLR 2025, 24-28 April 2025, Singapore. |
| [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] | ICLR 2025, 24-28 April 2025, Singapore. |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | AAAI 2026, 20-27 January 2026, Singapore. |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | ICML 2026, 6-11 July 2026, Seoul. |

## Connection to Qiao's work

In Qiao's publication record, data-centric ML appears in several forms. In unlearning, the data operation is removal or reweighting after training. In model-collapse work, the operation is selection of real or synthetic examples before recursive training, with low-resource verification exposing how local filters can mistake rare valid modes for low-quality samples. The common question is whether a learning system can identify which data matter, which data harm reliability, and which data can be safely ignored under realistic cost constraints.

## See also

- [[Data_Selection]]
- [[Sample_Selection_Bias]]
- [[Synthetic_Data_and_Model_Collapse|Synthetic Data]]
- [[Machine_Unlearning]]
- [[AI_and_Networks]]
