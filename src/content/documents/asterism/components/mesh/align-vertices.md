---
title: "Align Vertices"
description: "將容差內的鄰近頂點位置對齊，保留個別索引。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 380
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Tolerance"
    type: "Number"
    description: "幾何容差，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-07"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
  - name: "Moved Vertices"
    type: "Number"
    description: "Moved Vertices 的數值。"
---

## 使用方式

輸入 Mesh 及 Tolerance。元件調整距離接近的頂點座標，可改善微小位置差而保留分開的頂點索引。Moved Vertices 回報移動的頂點數。
