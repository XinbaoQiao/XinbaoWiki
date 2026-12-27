# Xinbaopedia OKF Bundle

This bundle exposes the public Xinbaopedia wiki as Markdown concepts with OKF v0.1-compatible frontmatter.

## Entry Points

- [Manifest](manifest.json) - bundle metadata and maintenance contract.
- [Graph](graph.json) - generated concept graph, backlinks, lifecycle metadata, and quality warnings.
- [Pages](pages.json) - public page catalog for lightweight consumers.
- [Schema](schema.json) - source and maintenance schema contract.
- [Sources](sources.json) - stable source IDs, page associations, and verification state.
- [Quality report](quality-report.json) - source, citation, review, relation, and retrieval coverage.
- [Update log](log.md) - chronological wiki maintenance history.

## Licensing

Original textual content and knowledge-graph metadata in this bundle are available under CC BY 4.0 only to the extent the licensor owns the applicable rights.
Software, protected media, brand assets, and third-party material have different terms. See the [repository licensing policy](https://github.com/XinbaoQiao/XinbaoWiki/blob/main/LICENSING.md).
Recommended attribution: "Xinbao Qiao and Xinbaopedia contributors, Xinbaopedia, https://github.com/XinbaoQiao/XinbaoWiki, CC BY 4.0." Indicate changes.

## Concepts

### Academic advisor

- [Angela Yingjun Zhang](concepts/Angela_Yingjun_Zhang.md) - CUHK Information Engineering professor and doctoral advisor of Xinbao Qiao.
- [Meng Zhang](concepts/Meng_Zhang.md) - Zhejiang University faculty member and master's advisor of Xinbao Qiao.
- [张萌](concepts/Meng_Zhang_zh.md) - 浙江大学教师，乔鑫宝硕士导师。
- [张颖珺](concepts/Angela_Yingjun_Zhang_zh.md) - 香港中文大学信息工程系教授，乔鑫宝博士导师。

### CV summary

- [Curriculum Vitae](concepts/CV.md) - Academic CV of Xinbao Qiao, PhD student in Information Engineering at The Chinese University of Hong Kong.

### CV 摘要

- [简历](concepts/CV_zh.md) - 乔鑫宝的学术简历。现为香港中文大学信息工程系博士生。

### Education timeline

- [Education](concepts/Education.md) - Xinbao Qiao’s degrees, academic record, and selected coursework.

### Maintenance log

- [Log](concepts/log.md) - Append-only maintenance log for the wiki.

### Model family

- [Random Forest](concepts/Random_Forest.md) - Randomized tree ensembles and their efficient maintenance in DynFrs.

### PhD student

- [Xinbao Qiao](concepts/Xinbao_Qiao.md) - PhD student in Information Engineering at The Chinese University of Hong Kong. His research spans AI and Networks, Data-Centric Machine Learning and Trustworthy AI.

### Project overview

- [Research projects](concepts/Projects.md) - Projects on distributed estimation, synthetic data verification, training data removal and reweighting, and language model judgments.

### Public research university

- [Shandong University](concepts/Shandong_University.md) - Xinbao Qiao completed his bachelor’s degree in Communication Engineering at Shandong University in 2022.
- [The Chinese University of Hong Kong](concepts/The_Chinese_University_of_Hong_Kong.md) - Current doctoral institution of Xinbao Qiao.
- [Zhejiang University](concepts/Zhejiang_University.md) - Xinbao Qiao completed his master’s degree in Artificial Intelligence at Zhejiang University in 2025.

### publication

- [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](concepts/Soft_Weighted_Machine_Unlearning.md) - Soft-weighted unlearning adjusts how much each training example contributes to improve fairness or robustness.
- [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](concepts/Soft_Weighted_Machine_Unlearning_zh.md) - 软加权遗忘根据每条训练样本对模型公平性或鲁棒性的影响，调整它在训练中的权重。
- [Decentralized Free-Support Wasserstein Barycenter](concepts/Decentralized_Free_Support_Wasserstein_Barycenter.md) - Neighboring sites exchange the positions of a few points to estimate a shared distribution while keeping their data local.
- [Decentralized Free-Support Wasserstein Barycenter](concepts/Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) - 各站点保留原始数据，与相邻站点交换少量代表点的位置，共同估计数据分布。
- [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](concepts/DynFrs.md) - After a record is deleted, DynFrs can defer rebuilding affected branches of a random forest until a prediction needs them.
- [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](concepts/DynFrs_zh.md) - 删除训练记录后，DynFrs 可以等到预测需要时再重建随机森林中受影响的分支。
- [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](concepts/EviCon.md) - EviCon measures how often peer advice leads language models to correct a mistake or abandon a correct answer.
- [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](concepts/EviCon_zh.md) - EviCon 分别统计语言模型听取同伴建议后改正错误和放弃正确答案的频率。
- [Hessian-Free Online Certified Unlearning](concepts/Hessian_Free_Online_Certified_Unlearning.md) - Corrections computed from a model’s training history let it process deletion requests without rereading the training data.
- [Hessian-Free Online Certified Unlearning](concepts/Hessian_Free_Online_Certified_Unlearning_zh.md) - 研究者利用训练轨迹预先算出每条记录的修正量，处理删除请求时就无需再读取训练集。
- [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](concepts/Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) - When two companies had the same share of positive reports, most of the models tested favored the one with more coverage.
- [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](concepts/Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md) - 两家公司的正面报道占比相同时，多数受测语言模型更愿意投资报道较多的公司。
- [When Sample Selection Bias Precipitates Model Collapse](concepts/When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) - Filtering out rare examples over successive rounds of training on synthetic data can accelerate model collapse.
- [When Sample Selection Bias Precipitates Model Collapse](concepts/When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) - 模型反复用合成数据训练时，偏向常见样本的筛选规则可能让少见类别逐渐消失，加速模型坍缩。

### Publication list

- [Publications](concepts/Publications.md) - Xinbao Qiao’s papers, with publication details and links to papers and code.

### Research area

- [AI and Networks](concepts/AI_and_Networks.md) - Learning and optimization for network control, and network design for distributed learning and inference.
- [Data-Centric Machine Learning](concepts/Data_Centric_Machine_Learning.md) - The effects of data acquisition, use and deletion on model behavior.
- [Trustworthy AI](concepts/Trustworthy_AI.md) - Reliability, interpretability and controllability of AI systems.

### Research concept

- [Certified Data Removal](concepts/Certified_Data_Removal.md) - Deletion guarantees in machine unlearning.
- [Collaborative Evaluation](concepts/Collaborative_Evaluation.md) - Joint assessment of models, predictions and samples by participants with different observations and evaluation criteria.
- [Data Silos](concepts/Data_Silos.md) - Learning and evaluation across institutions with limited data sharing.
- [Distributed Wasserstein barycenters](concepts/Distributed_Wasserstein_Barycenter.md) - Estimation of a shared distribution from local observations and the communication cost of reaching consensus.
- [Influence Functions](concepts/Influence_Functions.md) - Methods for estimating how training examples affect learned models.
- [Interpretability](concepts/Interpretability.md) - Understanding model behavior and the influence of training data.
- [Model Collapse](concepts/Model_Collapse.md) - Distributional degradation during recursive model training.
- [Recursive Synthetic Data Training](concepts/Recursive_Synthetic_Data_Training.md) - Repeated training on data generated by earlier models.
- [Sample Selection Bias](concepts/Sample_Selection_Bias.md) - Differences between the selected sample and the target population in training or evaluation.
- [Synthetic data and its uses](concepts/Synthetic_Data.md) - Generated data used for training, evaluation, and collaboration.
- [Wasserstein Geometry](concepts/Wasserstein_Geometry.md) - Comparison of probability distributions through transport costs, with applications to distribution drift and barycenter estimation.

### Research experience

- [Experience](concepts/Experience.md) - Doctoral research at CUHK, a research internship at NUSRI-CQ and master’s research at Zhejiang University.

### Research institute

- [NUSRI-CQ](concepts/NUSRI_CQ.md) - Research internship institution of Xinbao Qiao.

### Research overview

- [Research](concepts/Research.md) - Xinbao Qiao’s research spans AI and Networks, Data-Centric Machine Learning and Trustworthy AI. His goal is to make advanced AI accessible to people and institutions with limited resources while maintaining reliability at scale.

### Research topic

- [Data Selection](concepts/Data_Selection.md) - The effects of sample selection and weighting on data coverage and model performance.
- [Distributed Learning](concepts/Distributed_Learning.md) - Coordination of training across devices with separate data and computing resources.
- [Fairness and Robustness](concepts/Fairness_and_Robustness.md) - Disparities in prediction errors across groups and the stability of predictions under changing conditions.
- [Language model reliability](concepts/LLM_Reliability.md) - Evidence behind language model answers, revisions and benchmark scores.
- [Machine Unlearning](concepts/Machine_Unlearning.md) - Removal of training records’ influence, verification against retraining and the cost of model updates.
- [Synthetic data and model collapse](concepts/Synthetic_Data_and_Model_Collapse.md) - Effects of repeated selection and reuse of generated examples on the diversity of later models’ outputs.

### Resource inventory

- [Portraits and conference images](concepts/Old_Homepage_Resources.md) - Portraits and conference images in Xinbao Qiao’s profile.

### Technical skills

- [Skills](concepts/Skills.md) - Programming languages, machine learning frameworks, research tools and language proficiency.

### Wiki index

- [Site index](concepts/index.md) - Research areas, topics and related concepts, with links to projects, papers and academic records.

### Wiki 索引

- [全站索引](concepts/index_zh.md) - 按研究方向浏览专题与相关概念，查找项目、论文和学术经历。

### 公立研究型大学

- [山东大学](concepts/Shandong_University_zh.md) - 乔鑫宝于 2022 年获得山东大学通信工程工学学士学位。
- [浙江大学](concepts/Zhejiang_University_zh.md) - 乔鑫宝于 2025 年获得浙江大学人工智能工学硕士学位。
- [香港中文大学](concepts/The_Chinese_University_of_Hong_Kong_zh.md) - 乔鑫宝当前博士阶段所在机构。

### 博士生

- [乔鑫宝](concepts/Qiao_Xinbao_zh.md) - 香港中文大学信息工程系博士生，研究方向为 AI 与网络、以数据为中心的机器学习和可信 AI。

### 技术技能

- [技能](concepts/Skills_zh.md) - 编程语言、机器学习框架、研究工具与语言能力。

### 教育时间线

- [教育经历](concepts/Education_zh.md) - 乔鑫宝的教育经历、学业成绩及部分课程。

### 模型族

- [随机森林](concepts/Random_Forest_zh.md) - 随机化决策树集成模型及其在 DynFrs 中的高效维护。

### 研究专题

- [公平性与鲁棒性](concepts/Fairness_and_Robustness_zh.md) - 不同群体之间的预测误差差异，以及环境变化下模型表现的稳定性。
- [分布式学习](concepts/Distributed_Learning_zh.md) - 数据与计算资源分散在多台设备时的协同训练。
- [合成数据与模型坍缩](concepts/Synthetic_Data_and_Model_Collapse_zh.md) - 生成样本的筛选与反复使用对后续模型输出多样性的影响。
- [大语言模型可靠性](concepts/LLM_Reliability_zh.md) - 语言模型的回答依据、改答行为与基准评测的有效性。
- [数据选择](concepts/Data_Selection_zh.md) - 样本选择和权重分配对数据覆盖范围与模型表现的影响。
- [机器遗忘](concepts/Machine_Unlearning_zh.md) - 训练记录影响的消除、遗忘效果的验证与模型更新的计算成本。

### 研究方向

- [AI 与网络](concepts/AI_and_Networks_zh.md) - 利用学习与优化方法调度网络资源，利用网络设计支撑分布式学习与推理。
- [以数据为中心的机器学习](concepts/Data_Centric_Machine_Learning_zh.md) - 数据获取、使用与删除对模型行为的影响。
- [可信 AI](concepts/Trustworthy_AI_zh.md) - 研究模型判断的可靠性、可解释性与可控性。

### 研究概念

- [Wasserstein 几何](concepts/Wasserstein_Geometry_zh.md) - 利用运输代价比较概率分布，分析分布偏移并估计共同的参考分布。
- [分布式 Wasserstein 重心](concepts/Distributed_Wasserstein_Barycenter_zh.md) - 基于局部观测的共同分布估计与节点达成一致所需的通信开销。
- [协作评估](concepts/Collaborative_Evaluation_zh.md) - 观测范围与判断标准不同的参与方对模型、预测结果和样本质量的共同评估。
- [可解释性](concepts/Interpretability_zh.md) - 理解模型行为及训练数据的影响。
- [合成数据的定义与用途](concepts/Synthetic_Data_zh.md) - 用于训练、评估与协作的生成数据。
- [影响函数](concepts/Influence_Functions_zh.md) - 估计训练样本对已训练模型影响的方法。
- [数据孤岛](concepts/Data_Silos_zh.md) - 数据共享受限时的跨机构学习与评估。
- [样本选择偏差](concepts/Sample_Selection_Bias_zh.md) - 训练或评测中所选样本与目标总体之间的系统性差异。
- [模型坍缩](concepts/Model_Collapse_zh.md) - 递归模型训练中的分布退化。
- [认证数据删除](concepts/Certified_Data_Removal_zh.md) - 机器遗忘中的数据删除保证。
- [递归合成数据训练](concepts/Recursive_Synthetic_Data_Training_zh.md) - 反复使用前代模型生成的数据进行训练。

### 研究概览

- [研究](concepts/Research_zh.md) - 乔鑫宝的研究涵盖 AI 与网络、以数据为中心的机器学习和可信 AI 三个方向。他的长期目标是让资源有限的用户和机构也能使用先进的人工智能技术，并保障系统在大规模部署时的可靠性。

### 研究经历

- [研究经历](concepts/Experience_zh.md) - 乔鑫宝在香港中文大学的博士研究、在新加坡国立大学重庆研究院的科研实习及在浙江大学的硕士研究。

### 研究院

- [NUSRI-CQ](concepts/NUSRI_CQ_zh.md) - 乔鑫宝研究实习阶段所在机构。

### 维护日志

- [日志](concepts/log_zh.md) - Wiki 的追加式维护日志。

### 论文列表

- [论文](concepts/Publications_zh.md) - 乔鑫宝的论文索引。

### 资源记录

- [肖像与会议图片](concepts/Old_Homepage_Resources_zh.md) - 乔鑫宝个人简介中的肖像与会议图片。

### 项目概览

- [研究项目](concepts/Projects_zh.md) - 分布式估计、合成数据验证、训练数据的删除与重加权、语言模型判断。
