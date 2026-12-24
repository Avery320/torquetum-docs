---
title: "Curve Closest Point"
description: "查詢曲線上距離指定點最近的位置、參數與距離。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 370
inputs:
  - name: "Point"
    type: "Point"
    description: "要查詢的空間點。"
    defaultValue: "(0, 0, 0)"
  - name: "Curve"
    type: "Curve"
    description: "要搜尋的曲線。"
outputs:
  - name: "Point"
    type: "Point"
    description: "曲線上的最近點。"
  - name: "Parameter"
    type: "Number"
    description: "最近點的正規化曲線參數，範圍 [0, 1]。"
  - name: "Distance"
    type: "Number"
    description: "輸入點與最近點之間的直線距離。"
---

## 使用方式

將 Parameter 接到 [Derivatives](derivatives.md) 或 [Curve Frame](curve-frame.md) 的 Parameter，可在同一位置取得導數或座標平面。
