---
title: "Colour RGB"
description: "以 Alpha、Red、Green、Blue 的 0～255 通道建立專案 Color。"
groupId: display
group: Display
groupOrder: 70
category: "Color"
order: 20
inputs:
  - name: "Alpha"
    type: "Number"
    description: "Alpha 有限通道值，先限制在 0 至 255，再四捨五入為整數。"
    defaultValue: "255"
  - name: "Red"
    type: "Number"
    description: "Red 有限通道值，先限制在 0 至 255，再四捨五入為整數。"
    defaultValue: "255"
  - name: "Green"
    type: "Number"
    description: "Green 有限通道值，先限制在 0 至 255，再四捨五入為整數。"
    defaultValue: "255"
  - name: "Blue"
    type: "Number"
    description: "Blue 有限通道值，先限制在 0 至 255，再四捨五入為整數。"
    defaultValue: "255"
outputs:
  - name: "Color"
    type: "Color"
    description: "正式 #rrggbbaa 色彩；輸入欄位雖先列 Alpha，輸出 Alpha 仍位於最後。"
---

## 使用方式

每個通道是 0～255，不是 0～1；Alpha 0 完全透明、255 不透明。輸入小數會先夾限再取整，不會因超出 255 自動按百分比換算。

## 輸入限制

通道需有限。Split ARGB 的輸出範圍不同，要接回此節點時，四個通道都需先乘 255，不能直接當成相同尺度使用。

## 範例

Alpha 128、Red 255、Green 0、Blue 0，得到 `#ff000080`。

## 相關 Node

[Split ARGB](split-argb.md)、[Color Swatch](color-swatch.md)、[Cloud Display](cloud-display.md)。
