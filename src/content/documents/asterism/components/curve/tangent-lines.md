---
title: "Tangent Lines"
description: "由點至圓或兩個圓之間建立切線線段。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 270
inputs:
  - name: "Circle"
    type: "Curve"
    description: "Circle 的曲線。"
  - name: "Point or Circle"
    type: "Geometry"
    description: "Point or Circle 的幾何。"
  - name: "Tangents"
    type: "Select"
    description: "Tangents 的文字。"
    defaultValue: "all"
    options: "All / Outer / Inner。接線值依序為 all / outer / inner。"
outputs:
  - name: "Lines"
    type: "Curve List"
    description: "Lines 的曲線清單。"
---

## 使用方式

Circle 接入第一個圓，Point or Circle 接入另一個圓或參考點。Tangents 可選全部、外公切線或內公切線，輸出所有有效的接觸線段。

## 輸入限制

內外公切線類型適用於兩個圓的情況；點在圓內或兩圓相對位置不適合時可能沒有結果。
