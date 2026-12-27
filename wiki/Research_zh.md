---
type: 研究概览
title: 研究
description: >-
  乔鑫宝的研究涵盖 AI 与网络、以数据为中心的机器学习和可信 AI
  三个方向。他的长期目标是让资源有限的用户和机构也能使用先进的人工智能技术，并保障系统在大规模部署时的可靠性。
tags:
  - zh
  - research
  - overview
  - 研究概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T11:36:31.733Z'
content_hash: 'sha256:73a680275a6227fd6dac355c2d623959485a9b30e25125b5c6eb3e787c2d279d'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-03-27'
name: 研究
language: zh
summary: >-
  乔鑫宝的研究涵盖 AI 与网络、以数据为中心的机器学习和可信 AI
  三个方向。他的长期目标是让资源有限的用户和机构也能使用先进的人工智能技术，并保障系统在大规模部署时的可靠性。
occupation: 研究概览
research_guide:
  areas:
    - slug: AI_and_Networks
      label: AI 与网络
      subareas:
        - id: ai-for-networks
          label: 用 AI 优化网络
          overview: 机器学习与优化方法可以改进路由选择、任务调度和资源分配。网络运营者可以根据流量预测提前调整传输路径，减少链路拥塞。
          image: /topics/network-routing.webp?v=15a126d74784
          problems: []
          alt: 两条线路连接相同的端点，数据包沿负载较低的下方线路传输。
          example: 流量变化下的路由与资源分配
        - id: networks-for-ai
          label: 用网络支撑 AI
          overview: 网络拓扑与通信协议影响分布式训练和推理。算力和带宽有限的设备可以有选择地与相邻节点交换信息，共同完成学习任务。
          image: Distributed_Learning
          problems:
            - Distributed_Learning
            - Distributed_Wasserstein_Barycenter
    - slug: Data_Centric_Machine_Learning
      label: 以数据为中心的机器学习
      subareas:
        - id: data-acquisition
          label: 数据获取
          overview: 数据来源和验证方法影响训练集的质量与覆盖范围。合成数据可以补充实测样本，但多轮筛选也可能误删罕见而有效的样本。
          image: Collaborative_Evaluation
          problems:
            - Collaborative_Evaluation
            - Synthetic_Data_and_Model_Collapse
        - id: data-use
          label: 数据使用
          overview: 数据建模、样本选择与协同优化决定每条记录对训练的贡献。改变样本权重可能同时影响总体准确率和不同群体的预测误差。
          image: Distributed_Wasserstein_Barycenter
          problems:
            - Data_Selection
        - id: data-deletion
          label: 数据删除
          overview: 删除原始记录后，训练样本仍可能影响模型的预测。机器遗忘研究消除这种影响的方法，兼顾删除保证、模型效用与更新成本。
          image: Machine_Unlearning
          problems:
            - Machine_Unlearning
    - slug: Trustworthy_AI
      label: 可信 AI
      subareas:
        - id: reliability
          label: 可靠性
          overview: 可靠性研究考察证据不足、数据分布变化或用户群体不同时，模型能否保持判断的准确性。比较不同条件下的错误，有助于发现平均准确率掩盖的风险。
          image: LLM_Reliability
          problems:
            - LLM_Reliability
            - Fairness_and_Robustness
        - id: interpretability
          label: 可解释性
          overview: 可解释性研究追溯影响模型判断的输入特征和训练样本。改变其中一项因素，再观察预测的变化，可以检验模型是否依赖这项信息。
          image: Data_Selection
          problems: []
          example: 训练数据归因与解释验证
        - id: controllability
          label: 可控性
          overview: 可控性研究考察模型能否按预期改变特定行为。评估干预效果时，既要检验目标行为的变化，也要检查模型在其他任务和人群中的表现。
          image: Fairness_and_Robustness
          problems: []
          example: 模型行为的定向调整与效果评估
  problems:
    Distributed_Learning:
      label: 分布式学习
      heading: 通信开销与模型收敛
      steps:
        - image: Distributed_Learning
          title: 局部观测
          text: 每台设备只能观测到部分训练数据。
        - image: AI_and_Networks
          title: 网络拓扑
          text: 相邻节点逐轮交换更新，信息由此传到更远的节点。
        - image: Distributed_Wasserstein_Barycenter
          title: 节点一致性
          text: 全网平均值趋于稳定时，各节点的估计仍可能相差很大。
      papers:
        - Decentralized_Free_Support_Wasserstein_Barycenter
    Collaborative_Evaluation:
      label: 协作评估
      heading: 局部数据覆盖不足时的样本验证
      steps:
        - image: Collaborative_Evaluation
          title: 本地记录的覆盖范围
          text: 一种鱼在本地海域很少出现，在另一片海域却很常见。
        - image: Data_Selection
          title: 有效样本的误删
          text: 只参考本地记录的筛选器可能把这种鱼的真实特征当成生成错误。
        - image: Synthetic_Data_and_Model_Collapse
          title: 多轮筛选的累积影响
          text: 这类图片反复被剔除，后续模型能学到的样本就越来越少。
      comparison:
        labels:
          - 本地记录
          - 多方记录
        steps:
          - image: Distributed_Wasserstein_Barycenter
            title: 共同参考分布
            text: 两地的调查记录合在一起，为识别这种鱼提供了依据。
          - image: Data_Selection
            title: 样本核验
            text: 扩大参考范围有助于减少误删。单张图片中的细节仍需核验。
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    Distributed_Wasserstein_Barycenter:
      label: 分布式重心计算
      heading: 分散观测下的共同分布估计
      steps:
        - image: Distributed_Learning
          title: 局部分布
          text: 不同站点观测到的数据分布各有特点。
        - image: AI_and_Networks
          title: 代表点
          text: 各站点与邻居交换代表点的位置。
        - image: Distributed_Wasserstein_Barycenter
          title: 重心估计
          text: 各站点逐步调整代表点的位置，逼近共同的参考分布。
      papers:
        - Decentralized_Free_Support_Wasserstein_Barycenter
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    Synthetic_Data_and_Model_Collapse:
      label: 合成数据
      heading: 代际训练中的多样性流失
      steps:
        - image: Data_Centric_Machine_Learning
          title: 初始分布
          text: 某些特征只在少数训练样本中出现。
        - image: Data_Selection
          title: 选择偏差
          text: 筛选器偏好常见样本，使罕见特征所占的比例进一步下降。
        - image: Synthetic_Data_and_Model_Collapse
          title: 分布偏移
          text: 后续模型越来越难生成带有这些特征的样本。
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    Data_Selection:
      label: 样本选择与加权
      heading: 样本权重与模型效用
      steps:
        - image: Data_Selection
          title: 样本选择
          text: 剔除异常值时，少见的有效观测也可能被误删。
        - image: Data_Centric_Machine_Learning
          title: 相对权重
          text: 降低权重可以减小一条记录对训练的影响。
        - image: Trustworthy_AI
          title: 群体误差与总体误差
          text: 重新加权可能缩小群体间的误差差距，同时提高总体错误率。
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
        - Soft_Weighted_Machine_Unlearning
    Machine_Unlearning:
      label: 机器遗忘
      heading: 删除保证与模型更新成本
      steps:
        - image: Data_Centric_Machine_Learning
          title: 训练样本的影响
          text: 删除原始记录后，它对模型参数的影响可能仍然存在。
        - image: Machine_Unlearning
          title: 模型更新
          text: 遗忘算法通过更新模型消除这条记录的影响。
        - image: Trustworthy_AI
          title: 重训练基准
          text: 去掉该记录后重新训练的模型是检验遗忘效果的参照。
      papers:
        - DynFrs
        - Hessian_Free_Online_Certified_Unlearning
        - Soft_Weighted_Machine_Unlearning
    LLM_Reliability:
      label: 语言模型可靠性
      heading: 语言模型的判断依据与推理偏差
      steps:
        - image: LLM_Reliability
          title: 虚假关联
          text: 随机散落的星点看起来像一只鸟。模型也可能把偶然出现的图案当成真实的联系。
        - image: Trustworthy_AI
          title: 同伴建议的影响
          text: 同伴的建议可能让模型改正错误，也可能让它放弃正确答案。仅凭答案的一致率无法区分这两种变化。
      parallel: true
      papers:
        - >-
          Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models
        - EviCon
    Fairness_and_Robustness:
      label: 公平性与鲁棒性
      heading: 群体误差差异与分布偏移
      parallel: true
      steps:
        - image: Fairness_and_Robustness
          title: 群体间的误差差异
          text: 总体准确率相近的模型，对特定群体的误拒率可能相差很大。
        - image: Data_Selection
          title: 数据变化下的鲁棒性
          text: 标签错误和输入分布的变化都可能影响预测准确率。
      papers:
        - Soft_Weighted_Machine_Unlearning
  papers:
    When_Sample_Selection_Bias_Precipitates_Model_Collapse:
      label: 选择偏差与模型坍缩
      text: 当真实参考样本有限时，筛选器可能反复拒绝有效的少数样本。论文比较了仅依赖本地数据和引入多方参考分布时的训练结果。
    Decentralized_Free_Support_Wasserstein_Barycenter:
      label: 分布式重心估计
      text: 即使全网的平均估计已接近目标，各节点的结果仍可能相差很大。论文分别考察了估计质量和节点间的分歧。
    DynFrs:
      label: 随机森林中的延迟更新
      text: DynFrs 标记受删除影响的部分，把一些重新计算推迟到预测真正需要这些结果时。
    Hessian_Free_Online_Certified_Unlearning:
      label: 连续删除请求的认证
      text: 训练后预先计算每条记录的修正量。收到请求时，合并相应的修正量，再按误差界加入噪声。
    Soft_Weighted_Machine_Unlearning:
      label: 样本权重、公平性与鲁棒性
      text: 降低权重可以减弱某些样本的作用。论文衡量这种调整对公平性、鲁棒性和模型效用的影响。降低权重本身不构成删除证明。
    Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models:
      label: 信息数量与判断偏差
      text: 两家公司的正面报道比例相同，多数受测模型仍偏好报道较多的一家。
    EviCon:
      label: 证据质量与从众行为
      text: 模型听取建议后可能改对，也可能把正确答案改错。两组模型即使最终一致率相同，这两类变化的比例也可能不同。
show_summary: false
translation_of: Research
---
[[Xinbao_Qiao|乔鑫宝]]研究如何让资源有限的个人和机构也能使用人工智能，并保障系统在大规模应用中的可靠性。

## 研究方向

1. **[[AI_and_Networks|AI 与网络]]** 研究如何用学习算法让网络适应需求变化，以及如何设计网络，让多台设备协同训练模型、完成推理。
2. **[[Data_Centric_Machine_Learning|以数据为中心的机器学习]]** 研究数据的获取、使用与删除如何影响模型学到的规律，以及单条记录对预测的影响有多大。
3. **[[Trustworthy_AI|可信 AI]]** 研究模型出错的条件、影响判断的证据，以及纠正特定错误时保留其他能力的方法。
