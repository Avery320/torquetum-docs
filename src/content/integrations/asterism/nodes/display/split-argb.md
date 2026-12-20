---
title: "Split ARGB"
description: "將 Color 分解為 Alpha、Red、Green、Blue 四個 0～1 的浮點通道。"
groupId: display
group: Display
groupOrder: 70
category: "Color"
order: 30
inputs:
  - name: "Color"
    type: "Color"
    description: "正式專案色彩，也可由輸入旁的共用色彩控制項設定。"
    defaultValue: "#ffffffff"
outputs:
  - name: "Alpha"
    type: "Number"
    description: "Alpha 正規化通道，範圍 0 至 1。"
  - name: "Red"
    type: "Number"
    description: "Red 正規化通道，範圍 0 至 1。"
  - name: "Green"
    type: "Number"
    description: "Green 正規化通道，範圍 0 至 1。"
  - name: "Blue"
    type: "Number"
    description: "Blue 正規化通道，範圍 0 至 1。"
---

## 使用方式

例如 `#ff000080` 的 Red 為 1、Green 與 Blue 為 0，Alpha 為 128／255。沒有轉換成線性色彩空間或輸出 0～255 的整數。

## 輸入限制

需要有效十六進位 Color。這裡的 0～1 輸出若要接回 Colour RGB，需各自乘 255；不會自動適配通道尺度。

## 相關 Node

[Colour RGB](colour-rgb.md)、[Color Swatch](color-swatch.md)。
