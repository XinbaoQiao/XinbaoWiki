---
type: Project overview
title: Research projects
description: >-
  Research on distributed estimation, verification of generated data, model
  updates and evidence in language models.
tags:
  - en
  - project
  - overview
  - project-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T13:47:48.084Z'
content_hash: 'sha256:3798c4873e0b0991c186977da4e87a85e8a8a113fada6cbe6a9210670f35a551'
reviewed_at: '2026-12-26T13:47:49.947Z'
review_due: '2027-03-26'
name: Research projects
summary: >-
  Research on distributed estimation, verification of generated data, model
  updates and evidence in language models.
occupation: Project overview
research_projects:
  - id: shared-distribution
    topic: Distributed_Wasserstein_Barycenter
    papers:
      - Decentralized_Free_Support_Wasserstein_Barycenter
    label: Estimating a common distribution
    heading: Estimating a Wasserstein barycenter across a network
  - id: synthetic-verification
    topic: Synthetic_Data_and_Model_Collapse
    papers:
      - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    label: Verifying generated examples
    heading: Verifying synthetic data over successive generations
  - id: training-records
    topic: Machine_Unlearning
    papers:
      - Hessian_Free_Online_Certified_Unlearning
      - DynFrs
      - Soft_Weighted_Machine_Unlearning
    label: Updating models after training
    heading: Updating a trained model after a deletion request
  - id: model-evidence
    topic: LLM_Reliability
    papers:
      - >-
        Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models
      - EviCon
    label: Evidence and answer revisions
    heading: Testing language models with noise and peer advice
show_summary: false
---
Xinbao Qiao and his collaborators study what changes when a device receives new information, a training record is withdrawn or a model hears a second opinion.

## Estimating a Wasserstein barycenter across a network

How can sites agree on a [[Distributed_Wasserstein_Barycenter|reference distribution]] without pooling their observations? Each site maintains representative points and exchanges their locations with its neighbors. The project tracks two outcomes separately, the quality of the network average and the disagreement between individual estimates.

- [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] · [Code on GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

## Verifying synthetic data over successive generations

When [[Synthetic_Data_and_Model_Collapse|generated examples]] return to the training set, a verifier’s decisions can persist for generations. The study compares filters based on local observations with [[Collaborative_Evaluation|verification across sites]] and traces which rare cases survive.

- [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]]

## Updating a trained model after a deletion request

A model may receive many [[Machine_Unlearning|deletion requests]] over its lifetime. The first two studies ask which parts of the training process a model needs to revisit and how to compare the update with retraining. The third examines partial changes in influence and their consequences for [[Fairness_and_Robustness|fairness and robustness]].

- [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]]
- [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]]
- [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]]

## Testing language models with noise and peer advice

Two studies of [[LLM_Reliability|language model reliability]] isolate different sources of error. One tests whether a model sees structure in random observations. The other varies the quality of a peer’s advice and counts corrections and losses of correct answers separately.

- [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]]
- [[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]]

[[Research|Research areas]] · [[Publications|Papers and resources]]
