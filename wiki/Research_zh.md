---
type: 研究概览
title: 研究
description: 乔鑫宝的研究涉及 AI 与网络、以数据为中心的机器学习和可信 AI，关注分布式优化、训练数据的影响及语言模型的可靠性。
tags:
  - zh
  - research
  - overview
  - 研究概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T14:25:16.716Z'
content_hash: 'sha256:df8eec04ab026bd2ed88f3118156f0a528c0250da971b9841b41a9d7a4a9c127'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-03-27'
name: 研究
language: zh
summary: 乔鑫宝的研究涉及 AI 与网络、以数据为中心的机器学习和可信 AI，关注分布式优化、训练数据的影响及语言模型的可靠性。
occupation: 研究概览
research_guide:
  areas:
    - slug: AI_and_Networks
      label: AI 与网络
      subareas:
        - id: ai-for-networks
          label: 用 AI 优化网络
          overview: 网络流量预测为路由和资源分配提供依据。研究重点是预测误差如何影响拥塞、端到端时延和网络资源利用率。
          image: /topics/network-routing.webp?v=15a126d74784
          problems: []
          alt: 两条线路连接相同的端点，数据包沿负载较低的下方线路传输。
          example: 流量变化下的路由与资源分配
        - id: networks-for-ai
          label: 用网络支撑 AI
          overview: 分布式学习与推理依赖设备间的通信。网络拓扑、消息内容和通信频率共同决定协作成本，也影响各节点学习结果的一致性。
          image: Distributed_Learning
          problems:
            - Distributed_Learning
            - Distributed_Wasserstein_Barycenter
    - slug: Data_Centric_Machine_Learning
      label: 以数据为中心的机器学习
      subareas:
        - id: data-acquisition
          label: 数据获取
          overview: 合成数据可以补充稀缺的真实样本。参考数据的代表性决定了筛选器能否区分生成错误和真实分布中的少见样本。
          image: Collaborative_Evaluation
          problems:
            - Collaborative_Evaluation
            - Synthetic_Data_and_Model_Collapse
        - id: data-use
          label: 数据使用
          overview: 样本选择与加权决定各类数据在训练中的作用。估计单个样本对准确率和群体误差的影响，有助于识别这两项目标之间的冲突。
          image: Distributed_Wasserstein_Barycenter
          problems:
            - Data_Selection
        - id: data-deletion
          label: 数据删除
          overview: 机器遗忘旨在消除指定记录对已训练模型的影响。用剩余数据重新训练得到的模型是评估遗忘效果的基准。
          image: Machine_Unlearning
          problems:
            - Machine_Unlearning
    - slug: Trustworthy_AI
      label: 可信 AI
      subareas:
        - id: reliability
          label: 可靠性
          overview: 可靠性研究考察模型在数据分布变化、证据不完整或同伴建议有误时的判断表现，区分独立推断中的错误与交互中传播的错误。
          image: LLM_Reliability
          problems:
            - LLM_Reliability
            - Fairness_and_Robustness
        - id: interpretability
          label: 可解释性
          overview: 可解释性研究追溯影响模型判断的训练样本、输入证据和内部表征。通过干预这些因素，可以检验解释能否预测模型行为的变化。
          image: Data_Selection
          problems: []
          example: 训练数据归因与解释验证
        - id: controllability
          label: 可控性
          overview: 可控性研究通过调整训练数据的影响或模型采纳建议的方式，纠正特定行为，并检验干预对其他能力的影响。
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
            text: 两地分别提供鱼类分布信息，筛选器就能识别本地少见、外地常见的鱼。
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
      text: 局部参考数据的偏差可在递归训练中加速模型坍缩。利用多个站点的分布构建 Wasserstein 参考分布，能缓解实验中观察到的多样性流失。
    Decentralized_Free_Support_Wasserstein_Barycenter:
      label: 分布式重心估计
      text: ITG 交替执行本地最优传输和邻居平均，在不汇集原始数据的条件下优化 Wasserstein 重心的支撑点位置。
    DynFrs:
      label: 随机森林中的延迟更新
      text: DynFrs 将每条记录的影响限制在部分决策树中，按需重建受影响的子树，减少精确遗忘所需的重复计算。
    Hessian_Free_Online_Certified_Unlearning:
      label: 连续删除请求的认证
      text: 基于训练轨迹预计算样本级修正量，再根据近似误差上界校准噪声，可在连续处理删除请求时提供认证保证。
    Soft_Weighted_Machine_Unlearning:
      label: 样本权重、公平性与鲁棒性
      text: 软加权遗忘将样本去留的二元选择推广为连续权重优化，在限制预估效用损失的同时改善公平性或对抗鲁棒性。
    Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models:
      label: 信息数量与判断偏差
      text: 三项人机对照实验揭示了语言模型从频次差异推断虚假关联的倾向。研究者进一步用特征干预检验了相关内部表征对判断的影响。
    EviCon:
      label: 证据质量与从众行为
      text: EviCon 分别衡量同伴建议带来的纠错和误导。ARBITER 将答案与证据分开评估，在五个模型的实验中减少了有害从众。
show_summary: false
translation_of: Research
---
[[Xinbao_Qiao|乔鑫宝]]研究数据和算力受限条件下的协同学习。各参与方掌握的样本不同，能够交换的信息也有限。他的研究考察通信方式对分布式优化的影响、训练样本对预测的作用，以及多智能体协作中判断错误的传播。

## 研究方向

1. **[[AI_and_Networks|AI 与网络]]** 研究机器学习在网络优化中的应用，以及支撑分布式训练与推理的通信机制。
2. **[[Data_Centric_Machine_Learning|以数据为中心的机器学习]]** 研究训练数据的获取、选择与删除，以及这些操作对模型行为的影响。
3. **[[Trustworthy_AI|可信 AI]]** 研究模型判断的可靠性、决策依据的可解释性和模型行为的可控性。
