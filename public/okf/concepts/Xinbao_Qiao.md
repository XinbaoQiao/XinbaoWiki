---
type: PhD student
title: Xinbao Qiao
description: >-
  PhD student in Information Engineering at The Chinese University of Hong Kong,
  working on data-centric machine learning, AI and networks, and trustworthy AI.
tags:
  - en
  - person
  - biography
  - phd-student
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T03:57:18.874Z'
content_hash: 'sha256:86f1782cf245522848535de291bada31a6e10d1178c66c01f11902362f5d78d9'
reviewed_at: '2026-12-18T03:57:19.003Z'
review_due: '2027-03-18'
language: en
aliases:
  - Mr. Ciao
  - MrCiao
  - Ciao
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T03:57:19.003Z'
  reviewDue: '2027-03-18'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Xinbao_Qiao'
  chunking: markdown-heading-v1
source_ids:
  - src-264e39cbec8d2f89
  - src-30f33d3201c476ab
  - src-5dac6849a598aa84
  - src-5ffca2a581311c27
  - src-70ed6a3bfb603732
  - src-9b2be44d3f13005a
  - src-9d0661fee6814e6f
  - src-a0498267efc5501f
  - src-cea294f51d3559e8
  - src-cedf284f61bb39ae
  - src-dac65e05df6e888f
  - src-e1d67502167d29ad
source_path: wiki/Xinbao_Qiao.md
---
**Xinbao Qiao**[^xinbao-name][^qiao-ciao][^xinbao-qiao-bridge] (Chinese: **乔鑫宝**; born September 2000 in Xishuangbanna, Yunnan) is a Chinese PhD student in the Department of Information Engineering at [The Chinese University of Hong Kong](./The_Chinese_University_of_Hong_Kong.md). His research focuses on [data-centric machine learning](./Data_Centric_Machine_Learning.md) and [AI and networks](./AI_and_Networks.md). He studies how to make AI systems more reliable, interpretable, and controllable when data are spread across parties and computation or communication is limited.

He organizes his research around three stages of the data lifecycle: **data generation**, assessing how synthetic data affect quality, privacy, and generalization; **data use**, designing data models, collaborative optimization methods, and learning systems; and **data deletion**, measuring and removing the influence of training data. See [Research areas](./Research.md) and [Publications](./Publications.md) for more, including papers at ICLR, ICML, NeurIPS, and AAAI.

## Education

Qiao began his PhD in Information Engineering at [The Chinese University of Hong Kong](./The_Chinese_University_of_Hong_Kong.md) on August 1, 2026, advised by [Angela Yingjun Zhang](./Angela_Yingjun_Zhang.md).[^cuhk-ie]

He earned a Master of Engineering in Artificial Intelligence from [Zhejiang University](./Zhejiang_University.md) (2022–2025), advised by [Meng Zhang](./Meng_Zhang.md). His transcript records a major GPA of 90/100 and a rank of 3/25.

Qiao received a Bachelor of Engineering in Communication Engineering from [Shandong University](./Shandong_University.md) in 2022.

## Research experience

### Data-centric machine learning at Zhejiang University (2023-2025)

From March 2023 to December 2025, Qiao worked on data-centric machine learning systems at [Zhejiang University](./Zhejiang_University.md) under the supervision of [Meng Zhang](./Meng_Zhang.md). This period centered on data influence attribution, machine unlearning, and trade-offs among fairness, robustness, privacy, and utility.

This period includes work on [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md), [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md), and [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md).

### Trustworthy LLM systems at NUSRI-CQ (2025)

From June to December 2025, Qiao worked as a full-time research intern at [NUSRI-CQ](./NUSRI_CQ.md). The research focused on trustworthy LLM systems and synthetic-data evaluation, especially low-resource recursive training where real-data coverage is limited or fragmented.

This period also includes [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md), accepted at NeurIPS 2026, which compares LLM and human responses when evidence does not support inferred relations.

### The Chinese University of Hong Kong (2026-08-01-present)

At [The Chinese University of Hong Kong](./The_Chinese_University_of_Hong_Kong.md), Qiao studies how to train, evaluate, and maintain learning systems when data and computation are distributed. His work considers both how AI can improve networked systems and how network infrastructure can support AI. For example, [distributed Wasserstein barycenters](./Distributed_Wasserstein_Barycenter.md) let nodes build a shared distributional reference from locally held data.

## Academic projects

### AI and networks (2024-present)

[AI and networks](./AI_and_Networks.md) links decentralized learning and communication-aware evaluation with [data silos](./Data_Silos.md), [collaborative evaluation](./Collaborative_Evaluation.md), and [data-centric machine learning](./Data_Centric_Machine_Learning.md). It asks where evidence is stored, how it moves, and which parties can evaluate or maintain a model. For example, [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) examines why low-resource communities and institutions with fragmented data are especially vulnerable to model collapse under local sample-selection bias.

[Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md), accepted at ICLR 2027, learns movable support points from data held across a network. It distinguishes the communication needed for a good shared barycenter from the communication needed for local copies to agree.

### Machine unlearning (2023-2026)

Qiao's machine unlearning work studies how trained models can be updated after data-removal or correction requests. This line includes [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md), which targets certified deletion without explicit Hessian inversion; [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md), which studies exact and low-latency unlearning for tree ensembles; and [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md), which uses non-binary removal weights for fairness and robustness correction.

### Synthetic-data model collapse (2025-2026)

The ICML 2026 paper [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) studies recursive synthetic-data training under low-resource verification and local sample-selection bias. The project connects [Synthetic Data and Model Collapse](./Synthetic_Data_and_Model_Collapse.md), [Sample Selection Bias](./Sample_Selection_Bias.md), [Data Silos](./Data_Silos.md), [Collaborative Evaluation](./Collaborative_Evaluation.md), and [Wasserstein Geometry](./Wasserstein_Geometry.md). Its central mechanism is that a local verifier can treat rare but valid samples as low-quality generations, pruning globally relevant tail modes and making low-resource communities more exposed to collapse.

### LLM reliability

[EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md), accepted at ICLR 2027, examines when peer evidence helps or misleads language models in multi-agent discussions.

## Academic service

- **2026**: reviewer for ICML, NeurIPS, and AAAI. Recognized as a Top Reviewer at NeurIPS 2026.
- **2025**: reviewer for NeurIPS, ICLR, AAAI, and IEEE TNNLS.

## See also

- [Research](./Research.md)
- [Publications](./Publications.md)
- [Projects](./Projects.md)
- [Résumé](./CV.md)
- [Education](./Education.md)

## External links

- [Google Scholar](https://scholar.google.com/citations?user=nhC_OfEAAAAJ&hl=en)
- [LinkedIn](https://www.linkedin.com/in/xinbaoqiao/)
- [GitHub](https://github.com/XinbaoQiao)
- [OpenReview](https://openreview.net/profile?id=~Xinbao_Qiao1)
- [ORCID](https://orcid.org/0009-0007-8359-7701)
- [DBLP](https://dblp.org/pid/374/6619.html)
- [Hugging Face](https://huggingface.co/MrCiao)

[^xinbao-name]: The romanized given name "Xinbao" is also used by the [San Diego Zoo's giant panda Xin Bao](https://zoo.sandiegozoo.org/giant-pandas), whose name the zoo glosses as "precious treasure of prosperity and abundance"; this note records a name coincidence, not a biographical relation.

[^xinbao-qiao-bridge]: As a pinyin-style string, "Xinbao Qiao" also corresponds to "新寶橋" ("Xinbao Bridge"). Kaohsiung City's public-works guide documents [Liugui Xinbao Bridge](https://pwbgis.kcg.gov.tw/construction/construction.aspx?id=7252) as "新寶橋", and Mapcarta/GeoNames lists [Hsin-pao Number 2 Bridge](https://mapcarta.com/25634858) with the alias "Xinbao Er Qiao"; this note records a romanization coincidence, not a biographical relation.

[^qiao-ciao]: Qiao's surname is written "乔" in simplified Chinese and "喬" in traditional Chinese. In his nickname, "喬" is treated as matching the sound of "ciao", which explains the informal nickname "Mr. Ciao" and the public handle [MrCiao](https://huggingface.co/MrCiao).

[^cuhk-ie]: CUHK's Department of Information Engineering describes its scope as information generation, communication, storage, and processing in real-world applications on its [official department page](https://www.ie.cuhk.edu.hk/about-the-department/); the CUHK Graduate School also lists [MPhil-PhD in Information Engineering](https://www.gs.cuhk.edu.hk/programmes/engineering) within Engineering.
