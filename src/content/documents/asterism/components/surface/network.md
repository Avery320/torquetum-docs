---
title: "Network Surface"
description: "依相互交叉的 U、V 曲線族建立網路曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 110
inputs:
  - name: "U Curves"
    type: "Curve List"
    description: "U Curves 的曲線清單。"
  - name: "V Curves"
    type: "Curve List"
    description: "V Curves 的曲線清單。"
  - name: "Edge Continuity"
    type: "Select"
    description: "Edge Continuity 的文字。"
    defaultValue: "position"
    options: "Loose / Position / Tangency / Curvature。接線值依序為 loose / position / tangent / curvature。"
  - name: "Tolerance"
    type: "Number"
    description: "幾何容差，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-05"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "求值後的曲面。"
---

## 使用方式

將依方向排列的 U Curves 與 V Curves 接入。Edge Continuity 選擇 Loose、Position、Tangency 或 Curvature，部分連續性條件使用來源曲面邊界作為支撐。Tolerance 控制曲線網路的建構精度。

## 輸入限制

兩組曲線需形成有效交叉網路且可建立相容的邊界，Tolerance 為正數。
