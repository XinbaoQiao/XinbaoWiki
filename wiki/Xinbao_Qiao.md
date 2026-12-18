---
type: PhD student
title: Xinbao Qiao
description: >-
  PhD student in Information Engineering at The Chinese University of Hong Kong
  studying how distributed data and communication limits shape machine learning.
tags:
  - en
  - person
  - biography
  - phd-student
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T13:25:32.049Z'
content_hash: 'sha256:1ab7a293cfea38b020f8628566983e0652c5e7049935832a174805c7cc6782c6'
reviewed_at: '2026-12-18T13:25:32.237Z'
review_due: '2027-03-18'
name: Xinbao Qiao
summary: >-
  PhD student in Information Engineering at The Chinese University of Hong Kong
  studying how distributed data and communication limits shape machine learning.
aliases:
  - Mr. Ciao
  - MrCiao
  - Ciao
occupation:
  - PhD student
born: |
  September 2000
  Xishuangbanna, Yunnan
residence: Hong Kong
affiliation:
  - label: 'Department of Information Engineering, The Chinese University of Hong Kong'
    url: /wiki/The_Chinese_University_of_Hong_Kong/
education:
  - label: The Chinese University of Hong Kong
    url: /wiki/The_Chinese_University_of_Hong_Kong/
    detail: '(PhD, ongoing)'
  - label: Zhejiang University
    url: /wiki/Zhejiang_University/
    detail: '(MEng, 2025)'
  - label: Shandong University
    url: /wiki/Shandong_University/
    detail: '(BEng, 2022)'
image: /images/Portrait.webp
image_alt: Studio portrait of Xinbao Qiao
image_gallery:
  - src: /images/Portrait-Singapore-ICLR-2025.webp
    alt: Xinbao Qiao at Singapore EXPO during ICLR 2025
    caption: 'Photograph taken at ICLR 2025, Singapore EXPO'
  - src: /images/Portrait-Seoul-ICML-2026.webp
    alt: AI-generated ICML 2026 Tech Walk scene in Seoul
    caption: 'Photograph generated for ICML 2026, Seoul COEX'
    fit: contain
links:
  - label: xinbaoqiao@link.cuhk.edu.hk
    url: 'mailto:xinbaoqiao@link.cuhk.edu.hk'
  - title: OpenReview
    label: Xinbao Qiao
    url: 'https://openreview.net/profile?id=~Xinbao_Qiao1'
  - title: GitHub
    label: XinbaoQiao
    url: 'https://github.com/XinbaoQiao'
nationality: Chinese
---
**Xinbao Qiao**[^xinbao-name][^qiao-ciao][^xinbao-qiao-bridge] (Chinese: **乔鑫宝**; born September 2000 in Xishuangbanna, Yunnan) is a Chinese PhD student in the Department of Information Engineering at [[The_Chinese_University_of_Hong_Kong|The Chinese University of Hong Kong]]. His work in [[Data_Centric_Machine_Learning|data-centric machine learning]] and [[AI_and_Networks|AI and networks]] examines how the data available to each participant shape the decisions a learning system makes.

His [[Research|research]] follows the data lifecycle through **data acquisition**, **data use**, and **data deletion**. He studies how filters used in synthetic data generation can discard rare but valid examples, how participants can evaluate data together without pooling their records, and how to remove the influence of individual examples after training. His [[Publications|papers]] include work at ICLR, ICML, NeurIPS, and AAAI.

## Education

Qiao began his PhD in Information Engineering at [[The_Chinese_University_of_Hong_Kong|The Chinese University of Hong Kong]] on August 1, 2026, advised by [[Angela_Yingjun_Zhang|Angela Yingjun Zhang]].[^cuhk-ie]

He earned a Master of Engineering in Artificial Intelligence from [[Zhejiang_University|Zhejiang University]] (2022–2025), advised by [[Meng_Zhang|Meng Zhang]]. His transcript records a major GPA of 90/100 and a rank of 3/25.

Qiao received a Bachelor of Engineering in Communication Engineering from [[Shandong_University|Shandong University]] in 2022.

## Research experience

### Data-centric machine learning at Zhejiang University (2023-2025)

From March 2023 to December 2025, Qiao worked on data-centric machine learning systems at [[Zhejiang_University|Zhejiang University]] under the supervision of [[Meng_Zhang|Meng Zhang]]. This period centered on data influence attribution, machine unlearning, and trade-offs among fairness, robustness, privacy, and utility.

The projects addressed three kinds of updates. [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] handles successive deletion requests, [[DynFrs|DynFrs]] updates the affected parts of a random forest, and [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure]] adjusts how much influence an example retains.

### Trustworthy LLM systems at NUSRI-CQ (2025)

From June to December 2025, Qiao worked as a full-time research intern at [[NUSRI_CQ|NUSRI-CQ]]. The research focused on trustworthy LLM systems and synthetic-data evaluation, especially low-resource recursive training where real-data coverage is limited or fragmented.

This period also includes [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]], accepted at NeurIPS 2026, which compares LLM and human responses when evidence does not support inferred relations.

### The Chinese University of Hong Kong (2026-08-01-present)

At [[The_Chinese_University_of_Hong_Kong|The Chinese University of Hong Kong]], Qiao studies how to train, evaluate, and maintain learning systems when data and computation are distributed. His work considers both how AI can improve networked systems and how network infrastructure can support AI. For example, [[Distributed_Wasserstein_Barycenter|distributed Wasserstein barycenters]] let nodes build a shared distributional reference from locally held data.

## Academic projects

### AI and networks (2024-present)

[[AI_and_Networks|AI and networks]] includes using AI to improve networks (AI for Networks) and using networks to support AI (Networks for AI). In the latter area, Qiao studies how communication can compensate for gaps in local data. A rare observation in one institution’s records may be common elsewhere. [[Collaborative_Evaluation|Collaborative evaluation]] draws on evidence across [[Data_Silos|data silos]] to help distinguish such observations from errors.

In [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] (ICLR 2027), Qiao and colleagues study how neighboring nodes can build a shared picture of their data. Each node keeps its observations locally and exchanges the locations of a small set of representative points.

### Machine unlearning (2023-2026)

Qiao's machine unlearning work studies how trained models can be updated after data-removal or correction requests. This line includes [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]], which targets certified deletion without explicit Hessian inversion; [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]], which studies exact and low-latency unlearning for tree ensembles; and [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]], which uses non-binary removal weights for fairness and robustness correction.

### Synthetic-data model collapse (2025-2026)

In [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] (ICML 2026), Qiao and colleagues study what happens when a model repeatedly trains on its own filtered output. A verifier with limited real data may reject valid examples that it rarely encounters. As this [[Sample_Selection_Bias|selection bias]] recurs, later models see fewer examples of those cases and become less likely to generate them.

### LLM reliability

Qiao’s work on [[LLM_Reliability|language model reliability]] examines how models respond to weak or misleading evidence. In [[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]] (ICLR 2027), the authors track both mistakes corrected after peer advice and correct answers lost to peer pressure.

## Academic service

- **2026**: reviewer for ICML, NeurIPS, and AAAI. Recognized as a Top Reviewer at NeurIPS 2026.
- **2025**: reviewer for NeurIPS, ICLR, AAAI, and IEEE TNNLS.

## See also

- [[Research]]
- [[Publications]]
- [[Projects]]
- [[CV|Résumé]]
- [[Education]]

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
