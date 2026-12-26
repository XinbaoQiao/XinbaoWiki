---
type: Research overview
title: Research
description: >-
  Xinbao Qiao studies how networks connect learners, how training examples shape
  models and when their predictions can be trusted.
tags:
  - en
  - research
  - overview
  - research-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T13:34:25.264Z'
content_hash: 'sha256:70b9e3a1de999eab9927a015913f574943229caf824783ab5960fedb207f2924'
reviewed_at: '2026-12-26T13:35:40.378Z'
review_due: '2027-03-26'
name: Research
summary: >-
  Xinbao Qiao studies how networks connect learners, how training examples shape
  models and when their predictions can be trusted.
occupation: Research overview
research_guide:
  areas:
    - slug: AI_and_Networks
      label: AI and networks
      question: What should devices exchange?
      overview: >-
        A network determines who can share information, how often and at what
        cost. The reverse also matters. Learning from traffic patterns can help
        a network allocate scarce bandwidth.
      topics:
        - Distributed_Learning
        - Collaborative_Evaluation
        - Distributed_Wasserstein_Barycenter
      initial: Collaborative_Evaluation
    - slug: Data_Centric_Machine_Learning
      label: Data-centric ML
      question: Which examples shape a model?
      overview: >-
        The same record can be useful because it is rare, overlooked by a filter
        and later withdrawn by its owner. These decisions affect both the
        examples a learner sees and the influence they retain after training.
      topics:
        - Synthetic_Data_and_Model_Collapse
        - Data_Selection
        - Machine_Unlearning
      initial: Synthetic_Data_and_Model_Collapse
    - slug: Trustworthy_AI
      label: Trustworthy AI
      question: When can a prediction be trusted?
      overview: >-
        An average score can conceal who bears the cost of errors. A plausible
        explanation can also persuade a model to abandon a correct answer.
        Testing reliability means changing the evidence or the population and
        checking which decisions change.
      topics:
        - LLM_Reliability
        - Fairness_and_Robustness
      initial: LLM_Reliability
  initial: Collaborative_Evaluation
  topics:
    Distributed_Learning:
      label: Distributed learning
      question: How can a device learn from distant peers?
      steps:
        - image: Distributed_Learning
          title: Local observations
          text: Each node sees part of the data.
        - image: AI_and_Networks
          title: Neighbor exchanges
          text: Updates travel through nearby nodes.
        - image: Distributed_Wasserstein_Barycenter
          title: Check agreement
          text: A good average can hide local errors.
      papers:
        - Decentralized_Free_Support_Wasserstein_Barycenter
    Collaborative_Evaluation:
      label: Collaborative evaluation
      question: Should a filter reject an unfamiliar fish?
      steps:
        - image: Collaborative_Evaluation
          title: 'One fish, two coastlines'
          text: Imagine a generated fish that is rare here but common elsewhere.
        - image: Data_Selection
          title: A local filter
          text: A local filter may mistake rarity for a generation error.
        - image: Synthetic_Data_and_Model_Collapse
          title: Repeated filtering
          text: Repeated rejection can make this fish harder to generate.
      comparison:
        labels:
          - Local records only
          - Shared evidence
        steps:
          - image: Distributed_Wasserstein_Barycenter
            title: A broader reference
            text: >-
              Surveys elsewhere give this fish a place in the shared
              distribution.
          - image: Data_Selection
            title: Reassess the sample
            text: >-
              A shared reference may reduce false rejections. Each example still
              needs checking.
      related: Data_Selection
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    Distributed_Wasserstein_Barycenter:
      label: Distributed barycenters
      question: How can sites agree on a reference while keeping records local?
      steps:
        - image: Distributed_Learning
          title: Separate datasets
          text: Local distributions differ in shape.
        - image: AI_and_Networks
          title: Messages between peers
          text: Peers share the positions of representative points.
        - image: Distributed_Wasserstein_Barycenter
          title: Estimate a barycenter
          text: Locations move to fit the data while weights stay fixed.
      papers:
        - Decentralized_Free_Support_Wasserstein_Barycenter
    Synthetic_Data_and_Model_Collapse:
      label: Synthetic data
      question: Which features can disappear when generated data are reused?
      steps:
        - image: Data_Centric_Machine_Learning
          title: Original data
          text: Some features are rare to begin with.
        - image: Data_Selection
          title: Select the next batch
          text: A biased filter favors familiar features.
        - image: Synthetic_Data_and_Model_Collapse
          title: Train the next model
          text: Rare features can become harder to reproduce.
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    Data_Selection:
      label: Selection and weighting
      question: How much should one record count?
      steps:
        - image: Data_Selection
          title: Select examples
          text: An outlier can be a valid rare example.
        - image: Data_Centric_Machine_Learning
          title: Adjust weights
          text: A record can remain but carry less weight.
        - image: Trustworthy_AI
          title: Evaluate trade-offs
          text: How do group errors and overall utility change?
      related: Collaborative_Evaluation
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
        - Soft_Weighted_Machine_Unlearning
    Machine_Unlearning:
      label: Machine unlearning
      question: What remains after a training record is deleted?
      steps:
        - image: Data_Centric_Machine_Learning
          title: Identify influence
          text: A record may have changed the model.
        - image: Machine_Unlearning
          title: Update the model
          text: Deleting a file leaves its training effect behind.
        - image: Trustworthy_AI
          title: Verify removal
          text: Compare with retraining without that record.
      papers:
        - DynFrs
        - Hessian_Free_Online_Certified_Unlearning
        - Soft_Weighted_Machine_Unlearning
    LLM_Reliability:
      label: Language model reliability
      question: What evidence should change a language model’s answer?
      steps:
        - image: LLM_Reliability
          title: A pattern in the noise?
          text: >-
            Scattered stars can look like a bird. When does a model infer a
            relationship from chance?
        - image: Trustworthy_AI
          title: Should a model follow its peers?
          text: >-
            After hearing advice, how many errors does a model correct and how
            many right answers does it abandon?
      parallel: true
      papers:
        - >-
          Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models
        - EviCon
    Fairness_and_Robustness:
      label: Fairness and robustness
      question: Can the same average hide different risks?
      parallel: true
      steps:
        - image: Fairness_and_Robustness
          title: Compare groups
          text: >-
            Which groups face more false rejections? Check the kinds of errors
            as well as their frequency.
        - image: Data_Selection
          title: Change the conditions
          text: >-
            If some labels are wrong or new inputs look different, which
            predictions remain stable?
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
      label: Estimating a shared distribution
      text: >-
        Neighbors exchange point locations. An accurate network average can hide
        local disagreement. With a fixed communication budget, the bound on
        disagreement does not guarantee stationarity.
    DynFrs:
      label: Deferred updates in random forests
      text: >-
        DynFrs marks affected parts of the forest and postpones some
        recomputation until a prediction needs the result.
    Hessian_Free_Online_Certified_Unlearning:
      label: Certifying successive deletions
      text: >-
        The method reuses statistics from training to process successive removal
        requests without explicitly inverting the full Hessian.
    Soft_Weighted_Machine_Unlearning:
      label: 'Sample weights, fairness and robustness'
      text: >-
        The study measures how partial changes to sample weights affect
        fairness, robustness and utility. Lowering a weight alone does not
        certify deletion.
    Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models:
      label: Inferring patterns from noise
      text: >-
        Three psychological tasks compare how people and language models infer
        relationships from random, unrelated or insufficient observations.
    EviCon:
      label: When another model’s advice misleads
      text: >-
        Advice can correct an error or displace a correct answer. Identical
        final agreement rates can hide different proportions of these changes.
show_summary: false
---
Xinbao Qiao studies how networks connect learners, how training examples shape models and when their predictions can be trusted.

## Research areas

1. **[[AI_and_Networks|AI and networks]]** How do devices [[Distributed_Learning|learn together]], [[Collaborative_Evaluation|evaluate evidence]] and [[Distributed_Wasserstein_Barycenter|estimate a shared distribution]] when communication is limited?
2. **[[Data_Centric_Machine_Learning|Data-centric machine learning]]** What happens when examples are [[Synthetic_Data_and_Model_Collapse|generated]], [[Data_Selection|selected and reweighted]] or [[Machine_Unlearning|removed after training]]?
3. **[[Trustworthy_AI|Trustworthy AI]]** Which evidence supports a [[LLM_Reliability|language model’s answer]]? How do errors vary [[Fairness_and_Robustness|across groups and changing conditions]]?

[[Projects|Research projects]] · [[Publications|Publications by year]]
