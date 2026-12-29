---
title: "Circular Dimension"
description: "在圓的平面上量測兩個方向間的圓心角。"
groupId: display
group: Display
groupOrder: 70
category: "Dimensions"
order: 330
inputs:
  - name: "Circle"
    type: "Curve"
    description: "Circle 的曲線。"
  - name: "First point"
    type: "Point"
    description: "First point 的點。"
  - name: "Second point"
    type: "Point"
    description: "Second point 的點。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Reflex angle"
    type: "Boolean"
    description: "Reflex angle 的布林值。"
    defaultValue: "false"
  - name: "Text size"
    type: "Number"
    description: "文字顯示大小，使用 Project 長度單位，至少 0.0001。"
    defaultValue: "0.1"
  - name: "Override text"
    type: "Text"
    description: "Override text 的文字。"
    defaultValue: ""
outputs:
  - name: "Measurement"
    type: "Number"
    description: "圓心角，以度表示。"
---

## 使用方式

接入 Circle 與兩個量測點。量測點會投影至圓的平面，再由圓心判定兩個方向。Reflex angle 可切換優角，Measurement 使用度。

## 輸入限制

Circle 須為有效圓，兩個量測方向需有效。
