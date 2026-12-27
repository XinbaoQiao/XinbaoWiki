---
type: Research topic
title: Synthetic data and model collapse
description: >-
  When filtered outputs become training data, a class missing from one
  generation can grow progressively rarer in later generations.
tags:
  - en
  - research
  - synthetic-data
  - topic
  - research-topic
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T14:25:16.724Z'
content_hash: 'sha256:1f5ce0e826bf3fcc522180db62ee01bb871344cff2e8f87803f951a831d06ae7'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
name: Synthetic data and model collapse
summary: >-
  When filtered outputs become training data, a class missing from one
  generation can grow progressively rarer in later generations.
aliases:
  - Synthetic Data and Model Collapse
occupation: Research topic
image: /topics/synthetic-data.webp?v=22b15c45b3c8
image_alt: >-
  Across three successive schools of fish, the yellow fish disappears first,
  then the red ones. Only teal fish remain.
image_caption: Biased filtering across training rounds can eliminate rare but valid examples.
relations:
  - type: depends-on
    target: Synthetic_Data
    label: concept foundation
research_parent: Data_Centric_Machine_Learning
short_title: Synthetic data
show_summary: false
---
[[Synthetic_Data|Synthetic data]] can supplement observations that are expensive or difficult to collect. When a model learns from earlier models’ outputs, its training set also reflects what those models missed. **Model collapse** describes a loss of fidelity to the original distribution that can develop over successive generations.

## Composition of successive training sets

In [[Recursive_Synthetic_Data_Training|recursive training]], generated examples may replace earlier observations or join a growing dataset. The proportion of original data, the diversity of the generator and the way examples are selected all matter. Retaining some original observations has reduced degradation in studies of [[Model_Collapse|model collapse]].[^collapse]

## Sample quality and distribution coverage

Individual outputs may look convincing even as rare cases disappear from a batch. Comparing successive generations against a fixed set of real observations helps distinguish changes in quality from changes in coverage. A reference set too small to include a rare group will also struggle to reveal its loss.

## Representative research

[[Xinbao_Qiao|Xinbao Qiao]] and colleagues analyzed how [[Sample_Selection_Bias|selection bias]] accumulates during recursive training. In image experiments with different class proportions across sites, some local filters accelerated diversity loss relative to random sampling. A [[Collaborative_Evaluation|shared Wasserstein reference]] constructed from several sites mitigated that loss.

| Paper | Conference |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## See also

- [[Data_Selection|Data selection]]
- [[Data_Silos|Data silos]]

[^collapse]: Shumailov et al., ["AI models collapse when trained on recursively generated data"](https://www.nature.com/articles/s41586-024-07566-y), *Nature* 631, 755-759 (2024), is a primary reference for the recursive model-collapse framing and reports reduced degradation when part of the original data is preserved.
