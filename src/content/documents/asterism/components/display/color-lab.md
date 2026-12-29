---
title: "Colour LAB"
description: "將 CIE L*a*b* 色彩轉換為帶有 Alpha 的 sRGB 色彩。"
groupId: display
group: Display
groupOrder: 70
category: "Color"
order: 70
inputs:
  - name: "Lightness"
    type: "Number"
    description: "CIE L* 明度，通常介於 0 與 100。"
    defaultValue: "0"
  - name: "A"
    type: "Number"
    description: "CIE a* 色度座標。"
    defaultValue: "0"
  - name: "B"
    type: "Number"
    description: "CIE b* 色度座標。"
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

Lightness 為 L*，A 表示綠至紅方向，B 表示藍至黃方向。使用 D65 參考白點，XYZ 的白點 Y 尺度為 100。輸出可直接用於幾何配色。
