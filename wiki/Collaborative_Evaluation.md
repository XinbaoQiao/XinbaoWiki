---
type: Research concept
title: Collaborative Evaluation
description: >-
  How several parties can assess generated samples when each sees only part of
  the underlying distribution.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:02:04.221Z'
content_hash: 'sha256:f97424dccb9a1fef48d5985db9ed2df45a9dced3d92d54d9fee2748a81df4f77'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
name: Collaborative Evaluation
summary: >-
  How several parties can assess generated samples when each sees only part of
  the underlying distribution.
occupation: Research concept
image: /topics/collaborative-evaluation.webp?v=63fa3f52f42a
image_alt: A yellow fish under a magnifier appears in just one of two observation cards.
image_caption: A species missing from one survey can be familiar to another observer.
research_parent: AI_and_Networks
show_summary: false
---
**Collaborative evaluation** brings together evidence from several sites to judge a model or a sample. It is useful when each site has seen a different part of the population.

## A rare example at one site

Consider a verifier trained on photographs from one coastline. A fish that rarely appears there may be common elsewhere. A low local score could mean the image is implausible, or simply that the verifier has seen few fish of that kind.

## Comparing local evidence

Qiao and his coauthors studied this distinction in [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|recursive training on synthetic data]]. Once a local filter discards a rare example, the next generator has less evidence of it. Across rounds, the effect can grow. The researchers used a [[Distributed_Wasserstein_Barycenter|shared reference distribution]] to compare samples against evidence from multiple sites. Its usefulness still depends on which populations those sites cover.

## See also

- [[When_Sample_Selection_Bias_Precipitates_Model_Collapse]]
- [[Data_Silos]]
- [[Wasserstein_Geometry]]
- [[Synthetic_Data_and_Model_Collapse|Synthetic Data]]
