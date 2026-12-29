---
title: "Vector Force"
description: "依線段方向與長度建立一致的向量力場。"
groupId: vector
group: Vector
groupOrder: 50
category: "Field"
order: 190
inputs:
  - name: "Line"
    type: "Curve"
    description: "Line 的曲線。"
  - name: "Bounds"
    type: "BRep"
    description: "限制有效範圍的邊界。"
outputs:
  - name: "Field"
    type: "Field"
    description: "可合併及求值的向量場資料。"
---

## 使用方式

將 Line 接入，其起終點差決定場向量的方向與大小。可用 Bounds 限制空間作用範圍，再與其他場使用 Merge Fields 疊加。

## 輸入限制

輸入需為直線段。
