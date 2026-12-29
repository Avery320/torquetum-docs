---
title: "Colour HSV"
description: "以色相、飽和度及明度建立帶有 Alpha 的色彩。"
groupId: display
group: Display
groupOrder: 70
category: "Color"
order: 60
inputs:
  - name: "Hue"
    type: "Number"
    description: "色相角，以度表示。"
    defaultValue: "0"
  - name: "Saturation"
    type: "Number"
    description: "飽和度，0 至 1。"
    defaultValue: "0"
  - name: "Value"
    type: "Number"
    description: "HSV 明度，0 至 1。"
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

Hue 使用度，Saturation 與 Value 使用 0 至 1。調整 Value 可控制從黑色到所選色相的明度。

## 相關 Node

[Split AHSV](split-ahsv.md)。
