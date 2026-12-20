---
title: "Multiply Vector"
description: "將 Vector 的每個分量乘以 Scalar，改變長度或反轉方向。"
groupId: vector
group: Vector
groupOrder: 50
category: "Base"
order: 90
inputs:
  - name: "Vector"
    type: "Vector"
    description: "三分量有限向量；未連線時使用零向量。"
    defaultValue: "[0, 0, 0]"
  - name: "Scalar"
    type: "Number"
    description: "有限倍率；可為零或負數。"
    defaultValue: "1"
outputs:
  - name: "Vector"
    type: "Vector"
    description: "逐分量乘以 Scalar 的向量。"
---

## 使用方式

Scalar 2 將長度放大兩倍，-1 反轉方向，0 產生零向量。這不是兩向量逐分量相乘，也不會自動單位化。

輸出分量必須有限。除 Point On Ray 輸出 Point 外，這些向量運算本身不提供幾何 Preview 或 Bake。

## 相關 Node

[Negate Vector](negate-vector.md)、[Normalize](normalize.md)、[Vector Length](vector-length.md)。
