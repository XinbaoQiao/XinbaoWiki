---
type: 研究概念
title: 可解释性
description: 把模型的判断追溯到输入特征或训练记录，再改变这些因素，检验预测是否按预期变化。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - llm
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T13:43:31.265Z'
content_hash: 'sha256:ef5d1d0da763aec83904810f8406ffc655e25ec8f5d9e510a7d20862b44447c8'
reviewed_at: '2026-12-27T13:46:48.511Z'
review_due: '2027-06-25'
language: zh
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-27T13:46:48.511Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Interpretability_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Interpretability_zh.md
---
**可解释性**研究模型作出某次判断的依据。[乔鑫宝](./Qiao_Xinbao_zh.md)关注两类线索，一类是训练时见过的记录，另一类是模型处理当前输入时激活的内部特征。

## 训练数据归因

训练数据归因把一次预测与影响它的训练样本关联起来。研究者可以据此在评估[模型可靠性](./Trustworthy_AI_zh.md)时追查反复出错的原因，也可以在[以数据为中心的机器学习](./Data_Centric_Machine_Learning_zh.md)中调整训练集。

## 训练数据变动与归因验证

改变一条训练记录的权重，再比较预测的实际变化与[影响函数](./Influence_Functions_zh.md)的估计值，可以检验归因结果。他参与的[认证删除](./Hessian_Free_Online_Certified_Unlearning_zh.md)和[样本重加权](./Soft_Weighted_Machine_Unlearning_zh.md)研究分别考察了这类干预对模型参数或预测结果的影响。

在[错觉模式感知研究](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md)的社群评价任务中，研究者用稀疏自编码器找出与模型选择相关的一组内部特征。调整这组特征后，三个开放模型都更常选择描述次数较少的社群。这次干预检验了整组特征的作用，尚无法区分每个特征的贡献。
