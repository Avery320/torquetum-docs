---
title: "Delete Faces"
description: "依零起算的邏輯面索引刪除網格面。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 390
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Indices"
    type: "Number List"
    description: "零起算的索引清單。"
  - name: "Compact Vertices"
    type: "Boolean"
    description: "Compact Vertices 的布林值。"
    defaultValue: "true"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

將面索引清單接入 Indices。Compact Vertices 開啟時整理不再使用的頂點。可由 Mesh Topology 或其他面分類結果提供索引。

## 輸入限制

各索引須落在邏輯面清單範圍內。
