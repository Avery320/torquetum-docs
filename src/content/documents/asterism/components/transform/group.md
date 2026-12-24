---
title: "Group"
description: "將非空 Geometry List 保存成單一、可整體變換的 Geometry Group。"
groupId: transform
group: Transform
groupOrder: 55
category: "Group"
order: 120
inputs:
  - name: "Geometry"
    type: "Geometry List"
    description: "同一分支的非空正式幾何清單，支援多條連線。"
outputs:
  - name: "Group"
    type: "Group"
    description: "保留成員順序的單一 Geometry Group 資料。"
---

## 使用方式

將多個幾何接入，形成一筆 Group，可接 Move／Rotate 等整體變換，或 Preview、Bake。成員本身若是 Group，會保留巢狀關係。

這是正式幾何資料群組，不是 Data Tree 的分支，也不是 Node 畫布的視覺分組。按分支各自建立 Group，不自動合併所有分支。

## 輸入限制

每組至少需要一筆 Geometry，不接受純 Number、Vector 或 Transform。需要取回成員時使用 Ungroup；型別參數或 Set Mesh 不會自動拆解 Group 成員。

## 相關 Node

[Ungroup](ungroup.md)、[Geometry 參數](../parameter/geometry.md)、[Move](move.md)。
