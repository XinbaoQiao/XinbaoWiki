---
type: Model family
title: Random Forest
description: >-
  A random forest combines the predictions of many trees. Only trees trained on
  a withdrawn record may need repair.
tags:
  - en
  - research
  - model
  - model-family
timestamp: '2026-05-05T19:52:29+08:00'
modified: '2026-12-27T13:43:31.308Z'
content_hash: 'sha256:535119c21c97c4cd2b88b7be3ae623bdb5b9d99601231d3977a776c127d29c6a'
reviewed_at: '2026-12-27T13:46:48.511Z'
review_due: '2027-06-25'
name: Random Forest
summary: >-
  A random forest combines the predictions of many trees. Only trees trained on
  a withdrawn record may need repair.
occupation: Model family
research_parent: Machine_Unlearning
show_summary: false
---
A **random forest** combines predictions from many decision trees. The trees can use different random samples of records or features during training. At prediction time, an input follows a path to a leaf in each tree, and the forest combines the resulting predictions.[^breiman]

## Scope of forest updates

Deleting one record changes the statistics of the leaves it reached. A change to an earlier split can also affect the entire subtree below it. Tracking the trees that used a record limits the scope of a repair.

## Deferred updates in DynFrs

DynFrs marks branches affected by a deletion. Several edits to a branch can share one rebuild when a prediction next reaches it. This form of [[Machine_Unlearning|machine unlearning]] shifts some work to prediction time. For a service accessed over a [[AI_and_Networks|network]], both deletion latency and the wait for the next prediction matter.

## See also

- [[DynFrs]]

[^breiman]: Leo Breiman's 2001 paper "Random Forests" in Machine Learning 45(1), 5-32, is the standard reference for the model family.
