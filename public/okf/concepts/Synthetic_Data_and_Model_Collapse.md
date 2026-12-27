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
language: en
aliases:
  - Synthetic Data and Model Collapse
relations:
  - type: depends-on
    target: Synthetic_Data
    label: concept foundation
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T14:25:37.748Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Synthetic_Data_and_Model_Collapse'
  chunking: markdown-heading-v1
source_ids:
  - src-3e9d5d7dceceebc1
  - src-766234e11681dad2
source_path: wiki/Synthetic_Data_and_Model_Collapse.md
---
[Synthetic data](./Synthetic_Data.md) can supplement observations that are expensive or difficult to collect. When a model learns from earlier models’ outputs, its training set also reflects what those models missed. **Model collapse** describes a loss of fidelity to the original distribution that can develop over successive generations.

## Composition of successive training sets

In [recursive training](./Recursive_Synthetic_Data_Training.md), generated examples may replace earlier observations or join a growing dataset. The proportion of original data, the diversity of the generator and the way examples are selected all matter. Retaining some original observations has reduced degradation in studies of [model collapse](./Model_Collapse.md).[^collapse]

## Sample quality and distribution coverage

Individual outputs may look convincing even as rare cases disappear from a batch. Comparing successive generations against a fixed set of real observations helps distinguish changes in quality from changes in coverage. A reference set too small to include a rare group will also struggle to reveal its loss.

## Representative research

[Xinbao Qiao](./Xinbao_Qiao.md) and colleagues analyzed how [selection bias](./Sample_Selection_Bias.md) accumulates during recursive training. In image experiments with different class proportions across sites, some local filters accelerated diversity loss relative to random sampling. A [shared Wasserstein reference](./Collaborative_Evaluation.md) constructed from several sites mitigated that loss.

| Paper | Conference |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## See also

- [Data selection](./Data_Selection.md)
- [Data silos](./Data_Silos.md)

[^collapse]: Shumailov et al., ["AI models collapse when trained on recursively generated data"](https://www.nature.com/articles/s41586-024-07566-y), *Nature* 631, 755-759 (2024), is a primary reference for the recursive model-collapse framing and reports reduced degradation when part of the original data is preserved.
