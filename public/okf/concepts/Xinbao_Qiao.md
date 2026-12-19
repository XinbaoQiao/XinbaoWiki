---
type: PhD student
title: Xinbao Qiao
description: >-
  PhD student in Information Engineering at The Chinese University of Hong Kong
  whose research connects AI and networks with data-centric machine learning.
tags:
  - en
  - person
  - biography
  - phd-student
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-19T18:24:58.369Z'
content_hash: 'sha256:b3644edfa8ba8f58d56e89bdf1e04d6de8e8995f038c3e78e28240bb0b643bad'
reviewed_at: '2026-12-19T18:24:58.563Z'
review_due: '2027-03-19'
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
  reviewedAt: '2026-12-19T18:24:58.563Z'
  reviewDue: '2027-03-19'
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
**Xinbao Qiao**[^xinbao-name][^qiao-ciao][^xinbao-qiao-bridge] (Chinese: **乔鑫宝**; born September 2000 in Xishuangbanna, Yunnan) is a Chinese PhD student in the Department of Information Engineering at [The Chinese University of Hong Kong](./The_Chinese_University_of_Hong_Kong.md). His [research](./Research.md) connects artificial intelligence, communication networks, and data-centric machine learning.

[AI and networks](./AI_and_Networks.md). His research explores the intersection of artificial intelligence and communication networks from two complementary perspectives: **AI for Networks**, leveraging learning and optimization to improve network efficiency, resource allocation, and adaptability; and **Networks for AI**, designing communication-efficient learning and inference systems that enable distributed intelligence under limited bandwidth, computation, and data access. His broader goal is to make advanced AI capabilities more accessible, scalable, and reliable across resource-constrained environments.

[Data-centric machine learning](./Data_Centric_Machine_Learning.md). He organizes his research around three stages of the data lifecycle: **data generation**, assessing how synthetic data affect quality, privacy, and generalization; **data use**, designing data models, collaborative optimization methods, and learning systems; and **data deletion**, measuring and removing the influence of training data.

His [papers](./Publications.md) include work at ICLR, ICML, NeurIPS, and AAAI.

## Education

Xinbao Qiao began his PhD in Information Engineering at [The Chinese University of Hong Kong](./The_Chinese_University_of_Hong_Kong.md) on August 1, 2026, advised by [Angela Yingjun Zhang](./Angela_Yingjun_Zhang.md).[^cuhk-ie]

He earned a Master of Engineering in Artificial Intelligence from [Zhejiang University](./Zhejiang_University.md) (2022–2025), advised by [Meng Zhang](./Meng_Zhang.md). His transcript records a major GPA of 90/100 and a rank of 3/25.

Xinbao Qiao received a Bachelor of Engineering in Communication Engineering from [Shandong University](./Shandong_University.md) in 2022.

## Research experience

### The Chinese University of Hong Kong (2026–present)

At [The Chinese University of Hong Kong](./The_Chinese_University_of_Hong_Kong.md), Xinbao Qiao studies how to train, evaluate, and maintain learning systems when data and computation are distributed. In particular, [distributed Wasserstein barycenters](./Distributed_Wasserstein_Barycenter.md) let nodes build a shared distributional reference from locally held data.

### Trustworthy LLM systems at NUSRI-CQ (2025)

From June to December 2025, Xinbao Qiao worked as a full-time research intern at [NUSRI-CQ](./NUSRI_CQ.md). He studied language model reliability and how selection bias accumulates across training rounds when little real data is available.

This period also includes [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md), accepted at NeurIPS 2026, which compares LLM and human responses when evidence does not support inferred relations.

### Data-centric machine learning at Zhejiang University (2023–2025)

From March 2023 to December 2025, Xinbao Qiao worked on data-centric machine learning systems at [Zhejiang University](./Zhejiang_University.md) under the supervision of [Meng Zhang](./Meng_Zhang.md). He studied how individual training examples influence a model and how changing that influence affects fairness, robustness, privacy, and model utility.


## Academic projects

### AI and networks (2024–present)

An observation that looks unusual at one institution may be common elsewhere. In his work on [AI and networks](./AI_and_Networks.md), Xinbao Qiao studies how communication can fill gaps in local evidence. [Collaborative evaluation](./Collaborative_Evaluation.md) draws on evidence across [data silos](./Data_Silos.md) to help distinguish such observations from errors.

In [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md) (ICLR 2027), Xinbao Qiao and colleagues study how neighboring nodes can build a shared picture of their data. Each node keeps its observations locally and exchanges the locations of a small set of representative points.

### Machine unlearning (2023–2026)

Xinbao Qiao studies how to update a trained model when a data owner requests a deletion or correction.

- [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md) handles successive deletion requests without explicitly inverting the Hessian.
- [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md) updates only the affected parts of a random forest.
- [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md) adjusts how much influence a sample retains to address fairness and robustness concerns.

### Synthetic-data model collapse (2025–2026)

In [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) (ICML 2026), Xinbao Qiao and colleagues study what happens when a model repeatedly trains on its own filtered output. A verifier with limited real data may reject valid examples that it rarely encounters. As this [selection bias](./Sample_Selection_Bias.md) recurs, later models see fewer examples of those cases and become less likely to generate them.

### LLM reliability

Xinbao Qiao’s work on [language model reliability](./LLM_Reliability.md) examines how models respond to weak or misleading evidence. In [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md) (ICLR 2027), the authors track both mistakes corrected after peer advice and correct answers lost to peer pressure.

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

[^qiao-ciao]: Xinbao Qiao’s surname is written "乔" in simplified Chinese and "喬" in traditional Chinese. In his nickname, "喬" is treated as matching the sound of "ciao", which explains the informal nickname "Mr. Ciao" and the public handle [MrCiao](https://huggingface.co/MrCiao).

[^cuhk-ie]: CUHK's Department of Information Engineering describes its scope as information generation, communication, storage, and processing in real-world applications on its [official department page](https://www.ie.cuhk.edu.hk/about-the-department/); the CUHK Graduate School also lists [MPhil-PhD in Information Engineering](https://www.gs.cuhk.edu.hk/programmes/engineering) within Engineering.
