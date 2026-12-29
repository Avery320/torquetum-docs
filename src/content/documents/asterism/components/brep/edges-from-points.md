---
title: "Edges from Points"
description: "選取包含指定數量參考點的原生邊。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 250
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "Surface or BRep 的曲面或 BRep。"
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Minimum Points per Edge"
    type: "Number"
    description: "Minimum Points per Edge 的數值，至少 1。"
    defaultValue: "1"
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
  - name: "Matching Input Indices per Edge"
    type: "Number Tree"
    description: "Matching Input Indices per Edge 的數值，保留 Data Tree 分支。"
---

## 使用方式

將 BRep 與 Points 接入，Minimum Points per Edge 指定每條邊需匹配的最少點數。Coincidence Tolerance 控制點與邊的距離條件。Matching Input Indices per Edge 為各匹配邊所對應的輸入點索引。
