---
title: "Colour XYZ"
description: "將 CIE XYZ 三刺激值轉換成帶有 Alpha 的 sRGB 色彩。"
groupId: display
group: Display
groupOrder: 70
category: "Color"
order: 90
inputs:
  - name: "X"
    type: "Number"
    description: "CIE X 三刺激值。"
    defaultValue: "0"
  - name: "Y"
    type: "Number"
    description: "CIE Y 三刺激值。"
    defaultValue: "0"
  - name: "Z"
    type: "Number"
    description: "CIE Z 三刺激值。"
    defaultValue: "0"
  - name: "Alpha (0–1)"
    type: "Number"
    description: "Alpha (0–1) 的數值，範圍 0 至 1。"
    defaultValue: "1"
outputs:
  - name: "Color"
    type: "Color"
    description: "色彩值。"
---

## 使用方式

X、Y、Z 以 D65 為參考白點，白點為 Y=100 的尺度。輸出為可供 Color 端口使用的色彩值。
