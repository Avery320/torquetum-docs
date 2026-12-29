---
title: "Symbol (Simple)"
description: "以形狀、外半徑、旋轉及顏色建立實心平面標記。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 210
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
    description: "色彩值。"
    defaultValue: "#ffffffff"
outputs:
  - name: "Symbol"
    type: "Symbol"
    description: "可放置於點或平面的標記定義。"
---

## 使用方式

選擇圓形、正方形或三角形，設定大小、角度與填色。Symbol 是標記定義，需接至 Symbol Display 並指定放置位置。

## 輸入限制

Outer radius 必須為正值。
