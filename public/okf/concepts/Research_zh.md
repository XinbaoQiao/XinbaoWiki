---
type: 研究概览
title: 研究
description: 乔鑫宝研究通信条件和数据选择如何影响协同学习，以及如何判断模型的预测是否可靠。
tags:
  - zh
  - research
  - overview
  - 研究概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-29T18:52:49.043Z'
content_hash: 'sha256:5e0b3bf3ffeaed6e5ecd2e7d3ebda0aba646d8968789400c3e59d1e9b5915752'
reviewed_at: '2026-12-29T18:53:22.421Z'
review_due: '2027-03-29'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-29T18:53:22.421Z'
  reviewDue: '2027-03-29'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Research_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Research_zh.md
---
一个机构很少遇到的情况，在另一个机构可能很常见。正因为各方的经验有所不同，协作才有价值。可即使共同训练的模型在总体上表现得更好，它也可能更难识别小机构最关心的情形。[乔鑫宝](./Qiao_Xinbao_zh.md)研究信息怎样在各方之间传递、怎样影响学习，以及如何判断协作究竟帮到了谁。

## 研究方向

1. **[AI 与网络](./AI_and_Networks_zh.md)** 设想一组设备共同预测网络拥塞。最早发现异常的设备可能只掌握很少的数据，却能在其他设备作出决定前提供关键线索。网络需要为这条消息及时让出带宽，学习系统也要能判断它有多重要。一个长远目标是让通信与学习相互配合，让最有可能改变决策的消息赶在决策作出前到达。
2. **[以数据为中心的机器学习](./Data_Centric_Machine_Learning_zh.md)** 一个站点首次遇到的异常，在另一个站点可能已有丰富记录。引入这些记录能补足经验，但如果两地的环境不同，照搬其中的规律也会带来偏差。理想的数据管理方式应当让参与者知道，哪些数据改善了哪些人的预测，哪些影响已经过时，以及如何在情况变化后修正这些影响。
3. **[可信 AI](./Trustworthy_AI_zh.md)** 三个模型都报告一条链路出现故障，可能是因为它们各自观测到了异常，也可能是因为它们都引用了同一份过时的报告。两种情况下，三票赞同的分量很不一样。一个值得追求的目标是让协作系统能追溯证据的来源，识别仍有分歧的地方，并在关键证据缺失时把决定交给人来复核。
