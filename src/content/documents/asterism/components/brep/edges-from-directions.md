---
title: "Edges from Directions"
description: "依指定向量及角度容差篩選原生直線邊。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 260
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "Surface or BRep 的曲面或 BRep。"
  - name: "Directions"
    type: "Vector List"
    description: "方向向量清單。"
  - name: "Include Opposite Directions"
    type: "Boolean"
    description: "Include Opposite Directions 的布林值。"
    defaultValue: "true"
  - name: "Angle Tolerance (°)"
    type: "Number"
    description: "Angle Tolerance (°) 的數值，範圍 0 至 180。"
    defaultValue: "1"
outputs:
  - name: "Edges"
    type: "Curve List"
    description: "邊或邊索引。"
  - name: "Edge Indices"
    type: "Number List"
    description: "Edge Indices 的數值清單。"
  - name: "Matching Input Indices per Edge"
    type: "Number Tree"
    description: "Matching Input Indices per Edge 的數值，保留 Data Tree 分支。"
---

## 使用方式

接入 Directions 清單與 Angle Tolerance。Include Opposite Directions 開啟時亦匹配相反方向。輸出匹配邊、原始索引及每條邊對應的輸入方向索引。

## 輸入限制

方向向量須有效且非零。此篩選使用直線邊的方向。
