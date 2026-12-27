---
type: Research overview
title: Research
description: >-
  Xinbao Qiao studies distributed optimization, the influence of training data
  and the reliability of language models across AI and Networks, Data-Centric
  Machine Learning and Trustworthy AI.
tags:
  - en
  - research
  - overview
  - research-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T14:25:16.718Z'
content_hash: 'sha256:3ade0f468698ab4e7247a4af133b2a576f59960d719e3ace1d5ffbd16284a012'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-03-27'
name: Research
summary: >-
  Xinbao Qiao studies distributed optimization, the influence of training data
  and the reliability of language models across AI and Networks, Data-Centric
  Machine Learning and Trustworthy AI.
occupation: Research overview
research_guide:
  areas:
    - slug: AI_and_Networks
      label: AI and Networks
      subareas:
        - id: ai-for-networks
          label: AI for Networks
          overview: >-
            Traffic forecasts inform routing and resource allocation. The
            practical value of a forecast depends on how its errors affect
            congestion, end-to-end delay and network utilization.
          image: /topics/network-routing.webp?v=15a126d74784
          problems: []
          alt: >-
            Packets follow the less congested of two routes between the same
            endpoints.
          example: Routing and resource allocation under changing demand
        - id: networks-for-ai
          label: Networks for AI
          overview: >-
            Distributed training and inference depend on communication among
            devices. Network topology, message content and exchange frequency
            affect both communication costs and agreement among nodes.
          image: Distributed_Learning
          problems:
            - Distributed_Learning
            - Distributed_Wasserstein_Barycenter
    - slug: Data_Centric_Machine_Learning
      label: Data-Centric Machine Learning
      subareas:
        - id: data-acquisition
          label: Data Acquisition
          overview: >-
            Synthetic data can supplement scarce observations. A representative
            reference helps distinguish generation errors from valid examples
            that are rare in the observed data.
          image: Collaborative_Evaluation
          problems:
            - Collaborative_Evaluation
            - Synthetic_Data_and_Model_Collapse
        - id: data-use
          label: Data Use
          overview: >-
            Sample selection and weighting determine which observations shape a
            model. Estimating each example’s influence on accuracy and
            group-specific errors reveals potential conflicts between these
            objectives.
          image: Distributed_Wasserstein_Barycenter
          problems:
            - Data_Selection
        - id: data-deletion
          label: Data Deletion
          overview: >-
            Machine unlearning aims to remove the influence of specified records
            from a trained model. Retraining on the remaining data provides a
            reference for assessing the update.
          image: Machine_Unlearning
          problems:
            - Machine_Unlearning
    - slug: Trustworthy_AI
      label: Trustworthy AI
      subareas:
        - id: reliability
          label: Reliability
          overview: >-
            Reliability studies examine model judgments under distribution
            shifts, incomplete evidence and misleading advice. They distinguish
            errors in independent reasoning from those transmitted through
            interaction.
          image: LLM_Reliability
          problems:
            - LLM_Reliability
            - Fairness_and_Robustness
        - id: interpretability
          label: Interpretability
          overview: >-
            Interpretability research traces a prediction to training examples,
            input evidence or internal representations. Interventions test
            whether an explanation predicts changes in model behavior.
          image: Data_Selection
          problems: []
          example: Training data attribution and tests of explanations
        - id: controllability
          label: Controllability
          overview: >-
            Controllability research examines how changing the influence of
            training data or the use of peer advice affects a targeted behavior
            and other model capabilities.
          image: Fairness_and_Robustness
          problems: []
          example: Targeted changes to model behavior and their effects
  problems:
    Distributed_Learning:
      label: Distributed learning
      heading: Communication cost and convergence
      steps:
        - image: Distributed_Learning
          title: Local observations
          text: Each device observes part of the training data.
        - image: AI_and_Networks
          title: Network topology
          text: >-
            Updates reach distant peers through successive exchanges between
            neighbors.
        - image: Distributed_Wasserstein_Barycenter
          title: Agreement among nodes
          text: >-
            The network average may stabilize while individual estimates still
            differ.
      papers:
        - Decentralized_Free_Support_Wasserstein_Barycenter
    Collaborative_Evaluation:
      label: Collaborative evaluation
      heading: Sample verification with incomplete coverage
      steps:
        - image: Collaborative_Evaluation
          title: Coverage of local records
          text: A fish that is rare on one coast may be common on another.
        - image: Data_Selection
          title: False rejection
          text: >-
            A filter trained on local records may reject a realistic image of
            that fish.
        - image: Synthetic_Data_and_Model_Collapse
          title: Cumulative loss
          text: >-
            Repeated rejection leaves fewer examples of the species for later
            models to learn from.
      comparison:
        labels:
          - Local records
          - Records across sites
        steps:
          - image: Distributed_Wasserstein_Barycenter
            title: Shared reference distribution
            text: >-
              Information about the species on each coast helps the filter
              recognize fish seldom seen locally.
          - image: Data_Selection
            title: Sample verification
            text: >-
              A broader reference can reduce false rejections. An individual
              image may still contain errors.
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    Distributed_Wasserstein_Barycenter:
      label: Distributed barycenters
      heading: Distribution estimation from local observations
      steps:
        - image: Distributed_Learning
          title: Local distributions
          text: The observations at each site form a distinct distribution.
        - image: AI_and_Networks
          title: Representative points
          text: >-
            Sites exchange the positions of representative points with their
            neighbors.
        - image: Distributed_Wasserstein_Barycenter
          title: Barycenter estimation
          text: Each site adjusts its points to approximate a common distribution.
      papers:
        - Decentralized_Free_Support_Wasserstein_Barycenter
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    Synthetic_Data_and_Model_Collapse:
      label: Synthetic data
      heading: Diversity loss across generations
      steps:
        - image: Data_Centric_Machine_Learning
          title: Initial distribution
          text: Some features occur in very few training examples.
        - image: Data_Selection
          title: Selection bias
          text: A filter that favors familiar examples further reduces their share.
        - image: Synthetic_Data_and_Model_Collapse
          title: Distribution drift
          text: Later models reproduce the missing features less often.
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    Data_Selection:
      label: Selection and weighting
      heading: Sample weighting and model utility
      steps:
        - image: Data_Selection
          title: Sample selection
          text: Filtering outliers can discard rare but valid observations.
        - image: Data_Centric_Machine_Learning
          title: Relative weight
          text: A smaller weight reduces a record’s contribution to training.
        - image: Trustworthy_AI
          title: Group and overall errors
          text: >-
            Reweighting can narrow an error gap between groups while raising the
            overall error rate.
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
        - Soft_Weighted_Machine_Unlearning
    Machine_Unlearning:
      label: Machine unlearning
      heading: Removal guarantees and update costs
      steps:
        - image: Data_Centric_Machine_Learning
          title: Training influence
          text: A record can affect model parameters even after its file is deleted.
        - image: Machine_Unlearning
          title: Model update
          text: An unlearning method updates the model to remove that influence.
        - image: Trustworthy_AI
          title: Retraining baseline
          text: >-
            A model retrained without the record serves as the reference for
            evaluating removal.
      papers:
        - DynFrs
        - Hessian_Free_Online_Certified_Unlearning
        - Soft_Weighted_Machine_Unlearning
    LLM_Reliability:
      label: Language model reliability
      heading: Evidence and errors in language model judgments
      steps:
        - image: LLM_Reliability
          title: Spurious associations
          text: >-
            Randomly scattered stars can resemble a bird. A model may infer a
            relationship from a chance pattern.
        - image: Trustworthy_AI
          title: Reliance on peer advice
          text: >-
            Advice can correct a mistake or overturn a correct answer. Agreement
            alone obscures the difference.
      parallel: true
      papers:
        - >-
          Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models
        - EviCon
    Fairness_and_Robustness:
      label: Fairness and robustness
      heading: Error disparities and distribution shifts
      parallel: true
      steps:
        - image: Fairness_and_Robustness
          title: Error disparities
          text: >-
            Similar overall accuracy can mask a higher false rejection rate for
            one group.
        - image: Data_Selection
          title: Robustness to data changes
          text: >-
            Label errors and shifts in the input distribution can alter
            prediction accuracy.
      papers:
        - Soft_Weighted_Machine_Unlearning
  papers:
    When_Sample_Selection_Bias_Precipitates_Model_Collapse:
      label: Selection bias and model collapse
      text: >-
        Biased local references can accelerate model collapse during recursive
        training. A Wasserstein reference built from multiple sites reduced
        diversity loss in image experiments.
    Decentralized_Free_Support_Wasserstein_Barycenter:
      label: Distributed barycenter estimation
      text: >-
        ITG alternates local optimal transport with averaging among neighbors to
        optimize the locations of Wasserstein barycenter support points without
        pooling raw data.
    DynFrs:
      label: Deferred updates in random forests
      text: >-
        DynFrs restricts each record to a subset of trees and rebuilds affected
        subtrees on demand, reducing redundant computation during exact
        unlearning.
    Hessian_Free_Online_Certified_Unlearning:
      label: Certification of successive deletions
      text: >-
        Precomputing per-example corrections along the training trajectory and
        calibrating noise to a bound on approximation error enables certified
        removal across successive requests.
    Soft_Weighted_Machine_Unlearning:
      label: 'Sample weights, fairness and robustness'
      text: >-
        Soft-weighted unlearning optimizes continuous sample weights to improve
        fairness or adversarial robustness subject to a bound on estimated
        utility loss.
    Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models:
      label: Exposure and judgment
      text: >-
        Three experiments compared spurious inference in humans and language
        models. Interventions on frequency-sensitive features changed model
        judgments in a community evaluation task.
    EviCon:
      label: Evidence quality and conformity
      text: >-
        EviCon measures how often peer advice corrects errors or introduces
        them. ARBITER evaluates answers and evidence separately and reduced
        harmful conformity in tests on five models.
show_summary: false
---
[[Xinbao_Qiao|Xinbao Qiao]] studies collaborative learning under data and computing constraints. Participants often observe different samples and can exchange only limited information. His research examines how communication affects distributed optimization, how training examples influence predictions and how errors propagate among language model agents.

## Research areas

1. **[[AI_and_Networks|AI and Networks]]** covers machine learning for network optimization and communication for distributed training and inference.
2. **[[Data_Centric_Machine_Learning|Data-Centric Machine Learning]]** examines how the acquisition, selection and removal of training data affect model behavior.
3. **[[Trustworthy_AI|Trustworthy AI]]** examines the reliability of model judgments, the evidence behind them and the extent to which targeted interventions can change them.
