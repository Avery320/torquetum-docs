---
title: "Line Charge"
description: "將指定強度均勻分布於直線段，形成線電荷場。"
groupId: vector
group: Vector
groupOrder: 50
category: "Field"
order: 180
inputs:
  - name: "Line"
    type: "Curve"
    description: "Line 的曲線。"
  - name: "Strength"
    type: "Number"
    description: "作用強度。"
    defaultValue: "1"
  - name: "Bounds"
    type: "BRep"
    description: "限制有效範圍的邊界。"
outputs:
  - name: "Field"
    type: "Field"
    description: "可合併及求值的向量場資料。"
---

## 使用方式

以 Line 定義場源線段及分布範圍，Strength 為總作用強度，可帶正負方向。輸出 Field 供指定位置求值或與其他場疊加。

## 輸入限制

Line 必須是有效直線段。
