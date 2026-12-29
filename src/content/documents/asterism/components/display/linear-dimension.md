---
title: "Linear Dimension"
description: "量測兩點沿指定平面 X 軸的投影距離。"
groupId: display
group: Display
groupOrder: 70
category: "Dimensions"
order: 350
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
    description: "兩點沿 Plane X 軸的投影長度。"
---

## 使用方式

接入 Plane、First point 及 Second point。調整 Plane 的 X 軸即可控制尺寸量測方向，Offset 設定標註位置。Measurement 為沿 X 軸的投影距離。
