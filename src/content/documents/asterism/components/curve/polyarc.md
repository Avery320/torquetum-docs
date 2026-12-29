---
title: "PolyArc"
description: "透過相切圓弧與直線依序連接頂點。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 100
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Start Tangent"
    type: "Vector"
    description: "Start Tangent 的向量。"
  - name: "Closed"
    type: "Boolean"
    description: "封閉狀態或封閉選項。"
    defaultValue: "false"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
---

## 使用方式

輸入路徑的 Points，可提供 Start Tangent 指定第一段的初始方向。各段沿前一段的端點切線接續，Closed 設為 true 時連回起始點。

## 輸入限制

開放至少兩點，閉合至少三點。相鄰點及初始切線須有效。
