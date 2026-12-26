---
type: Research overview
title: Research
description: >-
  Xinbao Qiao’s research spans AI and Networks, Data-Centric Machine Learning
  and Trustworthy AI. His goal is to make advanced AI accessible to people and
  institutions with limited resources while maintaining reliability at scale.
tags:
  - en
  - research
  - overview
  - research-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T20:18:55.572Z'
content_hash: 'sha256:04ee8224c17e350362d6353ac0c19501e330e43ea5802fad9d3e0d05cec6b70f'
reviewed_at: '2026-12-26T20:20:48.972Z'
review_due: '2027-03-26'
name: Research
summary: >-
  Xinbao Qiao’s research spans AI and Networks, Data-Centric Machine Learning
  and Trustworthy AI. His goal is to make advanced AI accessible to people and
  institutions with limited resources while maintaining reliability at scale.
occupation: Research overview
research_guide:
  areas:
    - slug: AI_and_Networks
      label: AI and Networks
      subareas:
        - id: ai-for-networks
          label: AI for Networks
          overview: >-
            Learning and optimization guide routing, scheduling and resource
            allocation. Traffic forecasts help network operators reroute packets
            before a link becomes congested.
          image: /topics/network-routing.webp?v=15a126d74784
          problems: []
          alt: >-
            Packets follow the less congested of two routes between the same
            endpoints.
          example: Routing and resource allocation under changing demand
        - id: networks-for-ai
          label: Networks for AI
          overview: >-
            Network topology and communication protocols shape distributed
            training and inference. Devices with limited bandwidth and
            computation can cooperate by exchanging selected information with
            their neighbors.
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
            Data sources and verification methods shape the quality and coverage
            of a training set. Synthetic data can supplement observations, but
            repeated filtering may exclude valid rare cases.
          image: Data_Centric_Machine_Learning
          problems:
            - Collaborative_Evaluation
            - Synthetic_Data_and_Model_Collapse
        - id: data-use
          label: Data Use
          overview: >-
            Data modeling, sample selection and collaborative optimization
            determine how much each observation contributes to training.
            Changing the weights of examples can affect overall accuracy and the
            distribution of errors across groups.
          image: Data_Selection
          problems:
            - Data_Selection
        - id: data-deletion
          label: Data Deletion
          overview: >-
            A record can influence predictions even after it is deleted from
            storage. Machine unlearning seeks to remove that influence while
            balancing removal guarantees, model utility and update costs.
          image: Machine_Unlearning
          problems:
            - Machine_Unlearning
    - slug: Trustworthy_AI
      label: Trustworthy AI
      subareas:
        - id: reliability
          label: Reliability
          overview: >-
            Reliability concerns the consistency of model judgments when
            evidence is limited or conditions change. Comparing errors across
            groups and settings can reveal failures that average accuracy
            conceals.
          image: LLM_Reliability
          problems:
            - LLM_Reliability
            - Fairness_and_Robustness
        - id: interpretability
          label: Interpretability
          overview: >-
            Interpretability concerns the input features and training examples
            behind a prediction. Varying one factor at a time can test whether
            the model relies on the evidence an explanation identifies.
          image: Trustworthy_AI
          problems: []
          example: Training data attribution and tests of explanations
        - id: controllability
          label: Controllability
          overview: >-
            Controllability concerns the ability to change a particular behavior
            while preserving others. Reweighting examples may narrow an error
            gap between groups. Evaluation must also account for effects on
            other groups and tasks.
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
            text: Surveys from both coasts give the filter evidence of the species.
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
        When real reference data are scarce, a filter can repeatedly reject
        valid rare examples. The study compares local verification with
        verification using a shared reference.
    Decentralized_Free_Support_Wasserstein_Barycenter:
      label: Distributed barycenter estimation
      text: >-
        An accurate network average can hide considerable disagreement between
        sites. The study measures both the quality of the average and how
        closely the local estimates agree.
    DynFrs:
      label: Deferred updates in random forests
      text: >-
        DynFrs marks affected parts of the forest and postpones some
        recomputation until a prediction needs the result.
    Hessian_Free_Online_Certified_Unlearning:
      label: Certification of successive deletions
      text: >-
        After training, the method prepares a correction for each record. It
        combines the requested corrections and adds noise calibrated to the
        error bound.
    Soft_Weighted_Machine_Unlearning:
      label: 'Sample weights, fairness and robustness'
      text: >-
        The study measures how partial changes to sample weights affect
        fairness, robustness and utility. Lowering a weight alone does not
        certify deletion.
    Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models:
      label: Exposure and judgment
      text: >-
        Most models preferred the company with more coverage even when both
        companies had the same proportion of favorable reports.
    EviCon:
      label: Evidence quality and conformity
      text: >-
        Advice can correct an error or displace a correct answer. Identical
        final agreement rates can hide different proportions of these changes.
show_summary: false
---
Xinbao Qiao’s research spans AI and Networks, Data-Centric Machine Learning and Trustworthy AI. His goal is to make advanced AI accessible to people and institutions with limited resources while maintaining reliability at scale.

## Research areas

1. **[[AI_and_Networks|AI and Networks]]** Network control uses learning and optimization to allocate resources. Distributed learning and inference depend on the design of the network.
2. **[[Data_Centric_Machine_Learning|Data-Centric Machine Learning]]** Data acquisition, use and deletion shape what a model learns and retains. The research covers synthetic data quality, collaborative optimization and machine unlearning.
3. **[[Trustworthy_AI|Trustworthy AI]]** Reliability, interpretability and controllability guide the evaluation of model decisions, the evidence behind them and the effects of interventions.
