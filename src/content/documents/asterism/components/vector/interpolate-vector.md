---
title: "Interpolate Vector"
description: "依 Fraction 對 A、B 做分量線性混合；目前 Fraction 0 對應 B、1 對應 A。"
groupId: vector
group: Vector
groupOrder: 50
category: "Distance"
order: 160
inputs:
  - name: "A"
    type: "Vector"
    description: "第一個有限向量。"
    defaultValue: "[0, 0, 0]"
  - name: "B"
    type: "Vector"
    description: "第二個有限向量。"
    defaultValue: "[0, 0, 0]"
  - name: "Fraction"
    type: "Number"
    description: "混合倍率，可超出 0 至 1。"
    defaultValue: "0.5"
outputs:
  - name: "Vector"
    type: "Vector"
    description: "A × Fraction + B × (1 − Fraction)。"
---

## 使用方式

結果為 A 乘 Fraction 加上 B 乘 (1 減 Fraction)。0.5 是兩者平均；0 輸出 B，1 輸出 A。

## 輸入限制

Fraction 必須有限，但不限制在 0 至 1，超出時會線性外插。結果不單位化，也不是球面方向插值。所有輸出分量需有限。

## 相關 Node

[Add Vectors](add-vectors.md)、[Multiply Vector](multiply-vector.md)、[Normalize](normalize.md)。
