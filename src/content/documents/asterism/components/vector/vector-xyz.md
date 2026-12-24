---
title: "Vector XYZ"
description: "依 Project 長度單位輸入 X、Y、Z 三個分量建立 Vector。"
groupId: vector
group: Vector
groupOrder: 50
category: "Create"
order: 10
inputs:
  - name: "X"
    type: "Number"
    description: "X 分量，以 Project 長度單位輸入。"
    defaultValue: "0"
  - name: "Y"
    type: "Number"
    description: "Y 分量，以 Project 長度單位輸入。"
    defaultValue: "0"
  - name: "Z"
    type: "Number"
    description: "Z 分量，以 Project 長度單位輸入。"
    defaultValue: "0"
outputs:
  - name: "Vector"
    type: "Vector"
    description: "保存三個分量、供後續向量與位移運算使用的 Vector。"
---

## 使用方式

分量可正、可負或全為 0。多筆資料依 Data Tree 分支配對。Project 單位為 mm 時，X = 1000 代表沿 X 軸 1 m 的位移，相同的向量可接至 Move 或 Vector Length。若要取得單位方向，接到 Normalize。

## 輸入限制

各分量必須是有限數值。Vector 本身不提供幾何 Bake。

## 相關 Node

[Unit X](unit-x.md)、[Normalize](normalize.md)、[Vector Length](vector-length.md)、[Move](../transform/move.md)。
