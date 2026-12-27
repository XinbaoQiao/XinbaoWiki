---
type: Research topic
title: Fairness and Robustness
description: >-
  Disparities in prediction errors across groups and the stability of
  predictions under changing conditions.
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-27T11:36:31.706Z'
content_hash: 'sha256:ee892ca063898ab960745a69327f53b7efa6323c46776dffe237cfae611d42e6'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
name: Fairness and Robustness
summary: >-
  Disparities in prediction errors across groups and the stability of
  predictions under changing conditions.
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

## Group disparities in prediction errors

A missed case and a false alarm can have different consequences. Comparing each kind of error across groups makes disparities visible. The choice of groups, the reliability of their labels and the number of observations in each group all affect how well those differences can be estimated.

## Robustness to changes in data

A test might vary the quality of the input, introduce errors in training labels or change the mix of cases seen at deployment. Comparing each group’s performance before and after the change helps reveal whether a decline is widespread or concentrated in one group.

## Representative research

In their study of soft-weighted unlearning, [[Xinbao_Qiao|Xinbao Qiao]] and his coauthors examined how [[Data_Selection|changing training weights]] affects group disparities, robustness and overall utility. This [[Data_Centric_Machine_Learning|data-centric approach]] extends [[Machine_Unlearning|machine unlearning]] to settings where an example’s influence should change by degrees.

| Paper | Conference |
| --- | --- |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |

## See also

- [[Influence_Functions]]
