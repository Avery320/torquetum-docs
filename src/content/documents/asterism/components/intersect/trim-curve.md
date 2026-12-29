---
title: "Split / Trim Curve"
description: "依區域或 Solid 邊界分割曲線並分類各片段。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 250
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Regions or Solids"
    type: "Curve, Surface or single-face BRep List"
    description: "Regions or Solids 的截面幾何清單。"
  - name: "Tolerance"
    type: "Number"
    description: "幾何容差，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-07"
outputs:
  - name: "Split Curves"
    type: "Curve List"
    description: "Split Curves 的曲線清單。"
  - name: "Inside"
    type: "Curve List"
    description: "Inside 的曲線清單。"
  - name: "Outside"
    type: "Curve List"
    description: "Outside 的曲線清單。"
---

## 使用方式

將 Curve 與 Regions or Solids 接入，元件依不同的相交事件分段，回傳 Split Curves，以及分類後的 Inside 和 Outside。適合裁切穿越填充區域或封閉實體的曲線路徑。

## 輸入限制

區域輪廓須有效，Solid 須具封閉空間，Tolerance 非負。
