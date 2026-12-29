---
title: "BiArc"
description: "使用兩端位置及切線建立相切的兩段圓弧。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 250
inputs:
  - name: "Start"
    type: "Point"
    description: "起始位置或數值。"
  - name: "Start Tangent"
    type: "Vector"
    description: "Start Tangent 的向量。"
  - name: "End"
    type: "Point"
    description: "結束位置或數值。"
  - name: "End Tangent"
    type: "Vector"
    description: "End Tangent 的向量。"
  - name: "Segment Weight Ratio"
    type: "Number"
    description: "Segment Weight Ratio 的數值。"
    defaultValue: "1"
outputs:
  - name: "First Arc"
    type: "Curve"
    description: "First Arc 的曲線。"
  - name: "Second Arc"
    type: "Curve"
    description: "Second Arc 的曲線。"
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
---

## 使用方式

接入 Start、End 和個別端點切線。Segment Weight Ratio 調整兩段銜接的比例。可分別使用 First Arc 和 Second Arc，或使用已接合的 Curve。

## 輸入限制

端點與切線不可退化，Ratio 必須為正有限數。
