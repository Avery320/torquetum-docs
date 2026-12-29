---
title: "Edges from Length"
description: "依長度區間選取原始 BRep 邊。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 200
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "Surface or BRep 的曲面或 BRep。"
  - name: "Minimum Length"
    type: "Number"
    description: "Minimum Length 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "0"
  - name: "Maximum Length"
    type: "Number"
    description: "Maximum Length 的數值，使用 Project 長度單位，至少 0。"
outputs:
  - name: "Edges"
    type: "Curve List"
    description: "邊或邊索引。"
  - name: "Edge Indices"
    type: "Number List"
    description: "Edge Indices 的數值清單。"
---

## 使用方式

接入 Surface 或 BRep，設定 Minimum Length 及可選 Maximum Length。長度位於包含端點的區間內的邊與原始索引會一同輸出，可直接用於 Fillet Edge 或其他索引式操作。

## 輸入限制

長度範圍非負，最大值不能小於最小值。
