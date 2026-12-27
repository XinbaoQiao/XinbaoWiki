---
type: 研究概念
title: 合成数据的定义与用途
description: 用于训练、评估与协作的生成数据。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T11:36:31.743Z'
content_hash: 'sha256:c512d137e8ff9a754060ca5dd4a0cb4fe5932c614e439c1a3ebbe0eb214cf5b7'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
name: 合成数据的定义与用途
language: zh
summary: 用于训练、评估与协作的生成数据。
occupation: 研究概念
research_parent: Synthetic_Data_and_Model_Collapse_zh
show_summary: false
translation_of: Synthetic_Data
---
**合成数据**是通过模型或模拟过程生成、用于训练或评测的样本。它们可以替代部分实测记录，也可以与实测记录结合使用。

## 合成样本的用途

生成样本可以补充规模较小的训练集，也可以提供难以采集的测试案例。[[Xinbao_Qiao|乔鑫宝]]参与的[[Synthetic_Data_and_Model_Collapse|合成数据研究]]还考察了[[When_Sample_Selection_Bias_Precipitates_Model_Collapse|样本的取舍]]对后续模型所学分布的影响。

## 跨机构的数据覆盖

在递归训练中，依据少量本地记录进行[[Data_Selection|样本选择]]，可能反复排除当地少见的有效样本。覆盖范围逐渐缩小，可能加剧[[Model_Collapse|模型坍缩]]。[[Collaborative_Evaluation|协作评估]]利用多个站点的记录，为筛选器提供更广的参照。

## 参见

- [[Recursive_Synthetic_Data_Training|递归合成数据训练]]
