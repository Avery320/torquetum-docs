---
title: "Colour CMYK"
description: "以青、洋紅、黃、黑四個通道建立帶有 Alpha 的 sRGB 色彩。"
groupId: display
group: Display
groupOrder: 70
category: "Color"
order: 40
inputs:
  - name: "Cyan"
    type: "Number"
    description: "青色墨量比例，0 至 1。"
    defaultValue: "0"
  - name: "Magenta"
    type: "Number"
    description: "洋紅色墨量比例，0 至 1。"
    defaultValue: "0"
  - name: "Yellow"
    type: "Number"
    description: "黃色墨量比例，0 至 1。"
    defaultValue: "0"
  - name: "Black"
    type: "Number"
    description: "黑色墨量比例，0 至 1。"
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

Cyan、Magenta、Yellow、Black 使用 0 至 1 的比例，Alpha 以 0 表示透明、1 表示不透明。將 Color 接至 Custom Preview 或其他 Color 輸入。
