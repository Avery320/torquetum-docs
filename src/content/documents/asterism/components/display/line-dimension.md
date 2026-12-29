---
title: "Line Dimension"
description: "直接量測 Line 的長度並建立尺寸標註。"
groupId: display
group: Display
groupOrder: 70
category: "Dimensions"
order: 340
inputs:
  - name: "Line"
    type: "Curve"
    description: "Line 的曲線。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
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
    description: "直線的實際長度。"
---

## 使用方式

將 Line 接入，設定參考 Plane、Offset 及 Text size。Measurement 為兩端點的實際長度，Override text 只取代標註文字。

## 輸入限制

輸入需為有效直線幾何。
