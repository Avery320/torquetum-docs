---
title: "Vector Angle"
description: "量測兩個非零 Vector 的無方向夾角，以度表示。"
groupId: vector
group: Vector
groupOrder: 50
category: "Angles"
order: 140
inputs:
  - name: "A"
    type: "Vector"
    description: "第一個有限向量。"
    defaultValue: "[0, 0, 0]"
  - name: "B"
    type: "Vector"
    description: "第二個有限向量。"
    defaultValue: "[0, 0, 0]"
outputs:
  - name: "Angle"
    type: "Number"
    description: "0 至 180 度的夾角，不是弧度。"
---

## 使用方式

以 `acos((A·B)／(|A||B|))` 計算，再轉為度數。例如 X 與 Y 單位向量的結果為 90。

## 輸入限制

A、B 都需非零且分量有限；預設兩者為零，無法得到有效角度。非有限結果會回報錯誤。此節點不判斷順時針或逆時針。

## 相關 Node

[Signed Vector Angle](signed-vector-angle.md)、[Dot Product](dot-product.md)、[Normalize](normalize.md)。
