---
type: Research area
title: Trustworthy AI
description: >-
  Evidence behind model decisions, differences in group errors and stability
  under changing conditions.
tags:
  - en
  - research
  - area
  - research-area
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-26T13:35:38.638Z'
content_hash: 'sha256:2c8eb764a9d2c1e5861b1cbf3226ebc3cbfd440fab6ffe7b954aeb62cf4e55ae'
reviewed_at: '2026-12-26T13:35:40.380Z'
review_due: '2027-06-24'
name: Trustworthy AI
summary: >-
  Evidence behind model decisions, differences in group errors and stability
  under changing conditions.
occupation: Research area
image: /topics/trustworthy-ai.webp?v=b961b5591406
image_alt: >-
  A magnifying glass reveals a gold diamond connected to turquoise dots by navy
  lines.
image_caption: Auditing a model’s decision means tracing the evidence behind it.
research_parent: Research
short_title: Trustworthy AI
show_summary: false
---
**Trustworthy AI** studies when a model’s decisions hold up under scrutiny. A system can perform well on average and still fail the people who depend on it most. A model can also give a correct answer for reasons that will not carry over to a new case.

## Research questions

1. **[[LLM_Reliability|Language model reliability]]** When should new evidence change a model’s answer? What separates an inference grounded in observations from a pattern perceived by chance?
2. **[[Fairness_and_Robustness|Fairness and robustness]]** Who is most affected by an error, and how does performance change when data, labels or operating conditions shift?

## Testing an explanation

[[Interpretability]] can suggest which evidence a model used. One way to test that account is to vary the proposed evidence while keeping other features as similar as possible. For a claim about data deletion, the reference is a model trained without the record. [[Certified_Data_Removal|A removal certificate]] specifies the conditions and tolerance of that comparison.

## Representative research

Qiao and his coauthors compared judgments made from [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|random observations]] with human judgments. In a separate study, [[EviCon]] measured how often peer advice corrected a wrong answer or displaced a correct one. Work on [[Soft_Weighted_Machine_Unlearning|sample reweighting]] examined how an intervention in training affects group disparities and robustness.

## See also

- [[Machine_Unlearning|Machine unlearning]]
- [[Data_Selection|Data selection]]
- [[Projects|Research projects]]
