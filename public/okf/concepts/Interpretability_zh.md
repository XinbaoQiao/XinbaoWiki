---
type: 研究概念
title: 可解释性
description: 理解模型行为及训练数据的影响。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - llm
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T20:18:55.558Z'
content_hash: 'sha256:7cb9d05395b1f29cc8598ab4f409f8989128a7881d4c7febbb5f39ae3f4ad635'
reviewed_at: '2026-12-26T20:20:48.972Z'
review_due: '2027-06-24'
language: zh
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T20:20:48.972Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Interpretability_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Interpretability_zh.md
---
**可解释性** 指帮助人理解模型为何产生某种行为的方法。乔鑫宝的相关研究主要关注数据影响、错误诊断，以及支持可信决策的解释。

## 训练数据归因

训练数据归因把一次预测与影响它的训练样本关联起来。研究者可以据此在评估[模型可靠性](./Trustworthy_AI_zh.md)时追查反复出错的原因，也可以在[以数据为中心的机器学习](./Data_Centric_Machine_Learning_zh.md)中调整训练集。

## 训练数据变动与归因验证

改变一条训练记录的权重，再比较预测的实际变化与[影响函数](./Influence_Functions_zh.md)的估计值，可以检验归因结果。乔鑫宝参与的[认证删除](./Hessian_Free_Online_Certified_Unlearning_zh.md)和[样本重加权](./Soft_Weighted_Machine_Unlearning_zh.md)研究分别考察了这类干预对模型参数或预测结果的影响。

在另一项关于[错觉模式感知](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md)的研究中，作者使用稀疏自编码器识别了与错误推断相关的模型内部特征。研究者在三个模型中干预了一组特征。干预后，三个模型都更常选择描述次数较少的社群。这个实验检验了整组特征的作用，尚不能区分每个特征的贡献。
