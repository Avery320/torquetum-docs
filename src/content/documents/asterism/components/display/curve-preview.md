---
title: "Custom Curve Preview"
description: "以自訂顏色、線寬及實際長度的虛線圖樣預覽曲線。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 220
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Color"
    type: "Color"
    description: "色彩值。"
    defaultValue: "#ffffffff"
  - name: "Line width"
    type: "Number"
    description: "Line width 的數值，使用 Project 長度單位，至少 1e-06。"
    defaultValue: "0.01"
  - name: "Dash and gap lengths"
    type: "Number List"
    description: "依序交替排列的實線段長度及間隔長度。"
---

## 使用方式

接入 Curve 並設定 Color 及 Line width。Dash and gap lengths 留空時顯示實線，輸入交替的線段與間隔長度則顯示虛線；這些長度使用專案單位。

## 輸入限制

線寬及虛線圖樣的各段長度須為正值。元件只建立預覽。
