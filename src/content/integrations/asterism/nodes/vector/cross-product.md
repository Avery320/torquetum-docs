---
title: "Cross Product"
description: "計算 A × B，得到同時垂直於兩者的向量。"
groupId: vector
group: Vector
groupOrder: 50
category: "Base"
order: 10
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
    description: "叉積向量，大小為 |A||B|sinθ，不自動單位化。"
---

## 使用方式

方向遵循右手規則；交換 A、B 會反向。平行或零向量的結果為零向量。 多筆資料按分支逐項配對，不做全部組合。輸入與輸出分量需為有限數值。

除 Point On Ray 輸出 Point 外，這些向量運算本身不提供幾何 Preview 或 Bake。

## 相關 Node

[Vector XYZ](vector-xyz.md)、[Normalize](normalize.md)、[Vector Length](vector-length.md)。
