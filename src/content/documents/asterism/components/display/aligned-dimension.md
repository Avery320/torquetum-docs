---
title: "Aligned Dimension"
description: "量測兩點間的實際距離並沿其方向建立尺寸標註。"
groupId: display
group: Display
groupOrder: 70
category: "Dimensions"
order: 290
inputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "First point"
    type: "Point"
    description: "First point 的點。"
  - name: "Second point"
    type: "Point"
    description: "Second point 的點。"
  - name: "Offset"
    type: "Number"
    description: "有符號偏移量，使用 Project 長度單位。"
    defaultValue: "0.2"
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
    description: "兩點間的歐氏距離。"
---

## 使用方式

指定 First point、Second point 及參考 Plane，Offset 控制尺寸線的偏移，Text size 控制文字大小。Measurement 為實際距離，Override text 僅改變預覽文字。
