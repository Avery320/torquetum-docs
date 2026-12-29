---
title: "Simplify Curve"
description: "合併符合距離及角度容差的相鄰直線與圓弧。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 750
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Tolerance"
    type: "Number"
    description: "幾何容差，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-07"
  - name: "Angle Tolerance (rad)"
    type: "Number"
    description: "Angle Tolerance (rad) 的數值，範圍 0 至 3.141592653589793。"
    defaultValue: "0.001"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
  - name: "Changed"
    type: "Boolean"
    description: "Changed 的布林值。"
---

## 使用方式

先以較小 Tolerance 和 Angle Tolerance 對複合曲線進行簡化，Changed 指出是否找到可合併的部分。未變更時可沿用原 Curve。

## 輸入限制

距離為非負數，角度容差使用弧度。
