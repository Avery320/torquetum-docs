---
title: "Symbol (Advanced)"
description: "建立具有填色、外框、旋轉及可選中空區域的平面標記。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 200
inputs:
  - name: "Shape"
    type: "Select"
    description: "參與幾何運算的形體。"
    defaultValue: "circle"
    options: "circle / square / triangle。"
  - name: "Outer radius"
    type: "Number"
    description: "外部標記的半徑。"
    defaultValue: "0.1"
  - name: "Rotation (°)"
    type: "Number"
    description: "標記在平面上的旋轉角，以度表示。"
    defaultValue: "0"
  - name: "Color"
    type: "Color"
    description: "標記填色。"
    defaultValue: "#ffffffff"
  - name: "Outline"
    type: "Color"
    description: "外框色彩。"
    defaultValue: "#ffffffff"
  - name: "Line width"
    type: "Number"
    description: "外框線寬。"
    defaultValue: "0.01"
  - name: "Inner radius"
    type: "Number"
    description: "內部開口的半徑，0 表示實心。"
    defaultValue: "0"
outputs:
  - name: "Symbol"
    type: "Symbol"
    description: "可重複放置的平面標記定義。"
---

## 使用方式

選擇 circle、square 或 triangle，設定 Outer radius、Rotation、Color 及 Outline。Inner radius 大於零時建立內部開口，Line width 控制外框寬度。輸出 Symbol 接至 Symbol Display。

## 輸入限制

Outer radius 及 Line width 需為正值，Inner radius 必須小於 Outer radius。
