---
title: "Negate Vector"
description: "將 Vector 的三個分量取負，保留長度並反轉方向。"
groupId: vector
group: Vector
groupOrder: 50
category: "Base"
order: 100
inputs:
  - name: "Vector"
    type: "Vector"
    description: "三分量有限向量；未連線時使用零向量。"
    defaultValue: "[0, 0, 0]"
outputs:
  - name: "Vector"
    type: "Vector"
    description: "原向量乘以 -1 的結果。"
---

## 使用方式

接入 Vector，結果不改變原長度。零向量仍為零向量，非零向量會指向相反方向。

除 Point On Ray 輸出 Point 外，這些向量運算本身不提供幾何 Preview 或 Bake。

## 相關 Node

[Multiply Vector](multiply-vector.md)、[Vector XYZ](vector-xyz.md)。
