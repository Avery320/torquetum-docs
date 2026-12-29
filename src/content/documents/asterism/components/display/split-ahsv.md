---
title: "Split AHSV"
description: "將色彩分解為 Alpha、色相、飽和度與 HSV 明度。"
groupId: display
group: Display
groupOrder: 70
category: "Color"
order: 110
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
  - name: "Value"
    type: "Number"
    description: "HSV 明度，0 至 1。"
---

## 使用方式

接入 Color，Hue 回傳度，其他三個通道使用 0 至 1。可將數值用於色階分析或調整後接回 Colour HSV。
