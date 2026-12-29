---
title: "Edges from Faces"
description: "依面索引或面上的參考點取得相應的唯一原生邊。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 240
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "Surface or BRep 的曲面或 BRep。"
  - name: "Points on Faces"
    type: "Point List"
    description: "用來辨識原生面的參考位置清單。"
    defaultValue: "[]"
  - name: "Face Indices"
    type: "Number List"
    description: "已知的原生面索引清單。"
    defaultValue: "[]"
  - name: "Coincidence Tolerance"
    type: "Number"
    description: "Coincidence Tolerance 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-07"
outputs:
  - name: "Edges"
    type: "Curve List"
    description: "邊或邊索引。"
  - name: "Edge Indices"
    type: "Number List"
    description: "Edge Indices 的數值清單。"
---

## 使用方式

接入精確形體，提供 Points on Faces 或 Face Indices。參考點會在 Coincidence Tolerance 內辨識對應面，輸出所選面的不重複邊及原始索引。
