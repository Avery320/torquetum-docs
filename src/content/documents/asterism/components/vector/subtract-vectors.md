---
title: "Subtract Vectors"
description: "以 A 減去 B，逐分量計算 A − B。"
groupId: vector
group: Vector
groupOrder: 50
category: "Base"
order: 80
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
  - name: "Vector"
    type: "Vector"
    description: "A − B 向量。"
---

## 使用方式

順序會影響結果；交換 A、B 會使結果反向。 多筆資料按分支逐項配對，不做全部組合。輸入與輸出分量需為有限數值。

除 Point On Ray 輸出 Point 外，這些向量運算本身不提供幾何 Preview 或 Bake。

## 相關 Node

[Vector XYZ](vector-xyz.md)、[Normalize](normalize.md)、[Vector Length](vector-length.md)。
