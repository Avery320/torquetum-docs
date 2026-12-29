---
title: "Split AHSL"
description: "將色彩分解為 Alpha、色相、飽和度與 HSL 亮度。"
groupId: display
group: Display
groupOrder: 70
category: "Color"
order: 100
inputs:
  - name: "Color"
    type: "Color"
    description: "色彩值。"
    defaultValue: "#ffffffff"
outputs:
  - name: "Alpha"
    type: "Number"
    description: "透明度通道，0 至 1。"
  - name: "Hue"
    type: "Number"
    description: "色相角，以度表示。"
  - name: "Saturation"
    type: "Number"
    description: "飽和度，0 至 1。"
  - name: "Lightness"
    type: "Number"
    description: "HSL 亮度，0 至 1。"
---

## 使用方式

接入 Color，Hue 回傳度，其他三個通道使用 0 至 1。可調整單一通道再接回 Colour HSL。
