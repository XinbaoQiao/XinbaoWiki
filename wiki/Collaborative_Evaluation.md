---
type: Research topic
title: Collaborative Evaluation
description: >-
  How evaluators with different observations and standards can assess a model, a
  prediction or a sample together.
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T13:35:38.581Z'
content_hash: 'sha256:52e247ba984ad130896de5c302cc0c83d2ce101ca3db2ec6d33b5157733bef6b'
reviewed_at: '2026-12-26T13:35:40.364Z'
review_due: '2027-06-24'
name: Collaborative Evaluation
summary: >-
  How evaluators with different observations and standards can assess a model, a
  prediction or a sample together.
occupation: Research topic
image: /topics/collaborative-evaluation.webp?v=63fa3f52f42a
image_alt: A yellow fish under a magnifier appears in just one of two observation cards.
image_caption: A species missing from one survey can be familiar to another observer.
research_parent: AI_and_Networks
short_title: Collaborative evaluation
show_summary: false
---
**Collaborative evaluation** studies how several parties can judge a model, a prediction or a sample together. Each evaluator may have access to different observations, use a different standard or encounter different kinds of errors.

## Whose experience should count?

A model may work well at a large site and poorly at a smaller one. Giving each observation equal weight describes the average case in the pooled data. Giving each site equal weight answers a different question about the typical site. Neither average tells a reader which groups bear the most errors.

## What can disagreement reveal?

A low score may reflect an error, a difference in standards or a gap in one evaluator’s experience. Comparing judgments on the same examples can help separate these explanations. A [[Distributed_Wasserstein_Barycenter|shared reference distribution]] can broaden coverage when sites see different populations. If all sites miss the same cases, agreement offers little reassurance.

## Representative research

Qiao and coauthors studied [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|verification of synthetic data]] across sites. They compared local and shared references to assess how rejecting unfamiliar but valid examples affects later generations of a model.

## See also

- [[When_Sample_Selection_Bias_Precipitates_Model_Collapse]]
- [[Data_Silos]]
- [[Wasserstein_Geometry]]
- [[Synthetic_Data_and_Model_Collapse|Synthetic Data]]
