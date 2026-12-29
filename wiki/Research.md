---
type: Research overview
title: Research
description: >-
  Xinbao Qiao studies how communication and data choices shape collaborative
  learning and when people can rely on the resulting models.
tags:
  - en
  - research
  - overview
  - research-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-29T18:52:49.048Z'
content_hash: 'sha256:a6f39af9dbf466baf9ad762b2a1019f579623827a17445905036ab6b8881c8c5'
reviewed_at: '2026-12-29T18:53:22.421Z'
review_due: '2027-03-29'
name: Research
summary: >-
  Xinbao Qiao studies how communication and data choices shape collaborative
  learning and when people can rely on the resulting models.
occupation: Research overview
research_guide:
  areas:
    - slug: AI_and_Networks
      label: AI and Networks
      subareas:
        - id: ai-for-networks
          label: AI for Networks
          overview: >-
            A missed surge can leave packets waiting in a queue, while a false
            alarm can send them on a long detour. Forecasts with the same
            average error may therefore produce very different delays.
            Evaluating a forecast through the routing decisions it informs
            reveals which errors matter most.
          image: /topics/network-routing.webp?v=15a126d74784
          problems: []
          alt: >-
            Packets follow the less congested of two routes between the same
            endpoints.
          example: Routing and resource allocation under changing demand
        - id: networks-for-ai
          label: Networks for AI
          overview: >-
            Requiring every device to exchange messages at the same rate can
            make participation difficult for those with slow connections. A more
            flexible system would weigh both the urgency of a message and how
            much it adds, giving even an occasional contributor a chance to
            share knowledge others lack.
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
            A record unlike anything in a collection might be a mistake or the
            first observation of a blind spot. Independent observations from
            other settings can help tell the two apart. A useful test of a
            collection effort is which previously unfamiliar situations the
            model can now handle.
          image: Collaborative_Evaluation
          problems:
            - Collaborative_Evaluation
            - Synthetic_Data_and_Model_Collapse
        - id: data-use
          label: Data Use
          overview: >-
            The same record can improve predictions for one group and increase
            errors for another. Choosing how much weight to give it requires
            understanding who gains, who bears the additional errors and whether
            that tradeoff still makes sense when conditions change.
          image: Distributed_Wasserstein_Barycenter
          problems:
            - Data_Selection
        - id: data-deletion
          label: Data Deletion
          overview: >-
            Deleting a record can leave what a model learned from it intact. The
            challenge is to distinguish the influence unique to that record from
            knowledge supported by many others. Ideally, the person requesting
            deletion would also have a way to verify that the relevant influence
            is gone.
          image: Machine_Unlearning
          problems:
            - Machine_Unlearning
    - slug: Trustworthy_AI
      label: Trustworthy AI
      subareas:
        - id: reliability
          label: Reliability
          overview: >-
            A model may perform consistently in familiar settings yet make
            frequent mistakes for a new population or when a peer offers
            misleading advice. Identifying these conditions helps people decide
            which tasks to delegate and which judgments call for an independent
            check.
          image: LLM_Reliability
          problems:
            - LLM_Reliability
            - Fairness_and_Robustness
        - id: interpretability
          label: Interpretability
          overview: >-
            A plausible explanation can miss what drove a judgment. If a model
            cites a particular piece of evidence, changing that evidence should
            have a predictable effect on the conclusion. Testing that prediction
            can help a user decide which information to investigate.
          image: Data_Selection
          problems: []
          example: Training data attribution and tests of explanations
        - id: controllability
          label: Controllability
          overview: >-
            A model that ignores advice can avoid some misleading suggestions
            but also loses chances to correct mistakes. Finer control would let
            users make a model more sensitive to the quality of evidence and
            check that correcting one behavior leaves other useful abilities
            intact.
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
A situation rarely seen at one institution may be routine at another. That difference gives the two a reason to collaborate. Yet a shared model can improve on average while becoming less accurate in the very cases that matter most to the smaller institution. [[Xinbao_Qiao|Xinbao Qiao]] studies how information travels between participants, how it shapes learning and who ultimately benefits.

## Research areas

1. **[[AI_and_Networks|AI and Networks]]** Consider a group of devices predicting network congestion. A device with very little data may be the first to detect trouble. Its warning matters only if the network can deliver it while others still have time to act. A longer-term goal is to let learning guide the allocation of bandwidth so that messages with the greatest potential to change a decision arrive in time.
2. **[[Data_Centric_Machine_Learning|Data-Centric Machine Learning]]** One site may have years of records of an event that another has just encountered for the first time. Those records could fill a gap in local experience, yet differences between the sites can make a pattern learned in one misleading in the other. Ideally, participants could trace which data helped whom, recognize when that knowledge grew stale and revise its influence as conditions changed.
3. **[[Trustworthy_AI|Trustworthy AI]]** Three models may report a failed link because each detected a separate sign of trouble or because all three quoted the same outdated report. Their agreement carries very different weight in the two cases. A goal for collaborative AI is to trace the sources of evidence, make unresolved disagreements visible and refer a decision to a person when crucial evidence is missing.
