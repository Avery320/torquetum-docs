---
title: "Convex Edges"
description: "依相鄰面之間的二面角對 BRep 邊分類。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 230
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "Surface or BRep 的曲面或 BRep。"
  - name: "Tangent Tolerance (°)"
    type: "Number"
    description: "Tangent Tolerance (°) 的數值，範圍 0 至 90。"
    defaultValue: "1"
outputs:
  - name: "Convex Edges"
    type: "Number List"
    description: "Convex Edges 的數值清單。"
  - name: "Concave Edges"
    type: "Number List"
    description: "Concave Edges 的數值清單。"
  - name: "Mixed Edges"
    type: "Number List"
    description: "Mixed Edges 的數值清單。"
---

## 使用方式

連接具有相鄰面的 BRep，設定 Tangent Tolerance。輸出 Convex、Concave、Mixed 各組邊索引，可用於依凸凹類型選擇加工邊。

## 輸入限制

使用具有效面鄰接關係的流形邊。切線角容差介於 0 至 90 度。
