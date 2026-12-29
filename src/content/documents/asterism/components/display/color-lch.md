---
title: "Colour LCH"
description: "以 CIE L*、彩度及色相角建立 sRGB 色彩。"
groupId: display
group: Display
groupOrder: 70
category: "Color"
order: 80
inputs:
  - name: "Lightness"
    type: "Number"
    description: "CIE L* 明度，通常介於 0 與 100。"
    defaultValue: "0"
  - name: "Chroma"
    type: "Number"
    description: "CIE 彩度。"
    defaultValue: "0"
  - name: "Hue"
    type: "Number"
    description: "CIE 色相角，以度表示。"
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

以 LCH 的 Lightness、Chroma 及 Hue 指定顏色，Hue 使用度。此元件將 CIE 圓柱色彩座標轉至 sRGB，參考白點為 D65。
