---
title: "Vector XYZ"
description: "由 X、Y、Z 三個有限分量建立 Vector，不進行單位化。"
groupId: vector
group: Vector
groupOrder: 50
category: "Create"
order: 10
inputs:
  - name: "X"
    type: "Number"
    description: "X 分量，為一般數值，不隨專案長度單位換算。"
    defaultValue: "0"
  - name: "Y"
    type: "Number"
    description: "Y 分量，為一般數值，不隨專案長度單位換算。"
    defaultValue: "0"
  - name: "Z"
    type: "Number"
    description: "Z 分量，為一般數值，不隨專案長度單位換算。"
    defaultValue: "0"
outputs:
  - name: "Vector"
    type: "Vector"
    description: "保存三個分量的向量，不是 Point 幾何。"
---

## 使用方式

分量可正、可負，也可以全為 0。多筆數值按分支逐項配對；較短的輸入重複最後一項。

Vector XYZ 沒有長度單位控制，輸出被 Move、Extrude 等使用時才依該操作解讀。除 Point On Ray 輸出 Point 外，這些向量運算本身不提供幾何 Preview 或 Bake。

## 相關 Node

[Unit X](unit-x.md)、[Unit Y](unit-y.md)、[Unit Z](unit-z.md)、[Normalize](normalize.md)、[Vector Length](vector-length.md)。
