---
type: Research topic
title: Fairness and Robustness
description: >-
  How to identify unequal error rates across groups and test whether a model
  remains useful when conditions change.
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-26T13:35:38.605Z'
content_hash: 'sha256:a645666e176c2d5a0934fc9dc43bf676596d30142ad77e3295a406eff536d808'
reviewed_at: '2026-12-26T13:35:40.369Z'
review_due: '2027-06-24'
name: Fairness and Robustness
summary: >-
  How to identify unequal error rates across groups and test whether a model
  remains useful when conditions change.
occupation: Research topic
image: /topics/fairness-robustness.webp?v=7b42d91fd5aa
image_alt: >-
  A balance holds turquoise discs on one pan and coral triangles with faint
  shifted outlines on the other.
image_caption: >-
  Group comparisons and changes in test conditions reveal different kinds of
  errors.
research_parent: Trustworthy_AI
short_title: Fairness and robustness
show_summary: false
---
A model can achieve high accuracy while making most of its mistakes in one group. It can also perform well on clean inputs and fail when conditions change. **Fairness** concerns the distribution and consequences of decisions across groups. **Robustness** concerns how sensitive those decisions are to specified changes.

## Who bears the cost of an error?

A missed case and a false alarm can have different consequences. Comparing each kind of error across groups makes disparities visible. The choice of groups, the reliability of their labels and the number of observations in each group all affect how well those differences can be estimated.

## Which changes can the model withstand?

A test might vary the quality of the input, introduce errors in training labels or change the mix of cases seen at deployment. Comparing each group’s performance before and after the change helps reveal whether a decline is widespread or concentrated in one group.

## Representative research

In [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure]], Qiao and coauthors studied how [[Data_Selection|changing training weights]] affects group disparities, robustness and overall utility. This [[Data_Centric_Machine_Learning|data-centric approach]] extends [[Machine_Unlearning|machine unlearning]] to settings where an example’s influence should change by degrees.

## See also

- [[Soft_Weighted_Machine_Unlearning]]
- [[Machine_Unlearning]]
- [[Trustworthy_AI]]
- [[Influence_Functions]]
