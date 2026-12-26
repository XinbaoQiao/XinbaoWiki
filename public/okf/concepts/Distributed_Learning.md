---
type: Research concept
title: Distributed Learning
description: >-
  Learning with data, computation, or evaluation distributed across
  participants.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-06T06:22:22+08:00'
modified: '2026-12-26T12:02:04.237Z'
content_hash: 'sha256:80878bd0925de8d2fa937de706504ea0ad55db5cc6162b7a6d664816aba79170'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T12:02:47.133Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Distributed_Learning'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Distributed_Learning.md
---
In **distributed learning**, several devices or institutions share the work of fitting a model. A hospital, for example, may be able to send an update to a model without sending the patient records used to compute it.

## Who coordinates the updates?

In a common federated setup a server collects updates and sends an aggregate back to participants.[^fed] In a decentralized network each participant talks to its neighbors. News from a distant site can take several rounds to arrive. The cost of an update therefore depends on which devices can talk and how often they do so.

## What devices need to agree on

In Qiao’s [work on decentralized barycenters](./Decentralized_Free_Support_Wasserstein_Barycenter.md), each device estimates a set of points representing data across the network. A good average can conceal disagreement. A device that uses its own estimate for [evaluation](./Collaborative_Evaluation.md) needs to know how far that estimate lies from the others.

## See also

- [AI and Networks](./AI_and_Networks.md)
- [Data Selection](./Data_Selection.md)
- [Data Silos](./Data_Silos.md)

[^fed]: McMahan et al., "Communication-Efficient Learning of Deep Networks from Decentralized Data", AISTATS 2017, is a standard reference point for federated learning and communication-efficient decentralized optimization.
