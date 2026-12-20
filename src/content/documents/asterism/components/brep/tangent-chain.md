---
title: "Tangent Chain"
description: "從選定的邊找出相連且符合切線角度容差的邊鏈。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 150
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要操作的 Surface 或 BRep。索引須對應到此來源的拓樸。"
  - name: "Edge Indices"
    type: "Number List"
    description: "來源 Edge 的零起始索引清單，不可重複。"
  - name: "Tangent Angle"
    type: "Number"
    description: "允許的切線角度差，以度為單位，範圍 0 至 180。"
    defaultValue: "1"
outputs:
  - name: "Edge Indices"
    type: "Number List"
    description: "包含所選邊及符合切線條件的相連邊索引。"
---

## 使用方式

先取得來源 BRep 的邊索引，將起始邊接入。調整 Tangent Angle 控制選取範圍，再將結果接入 Fillet Edges 或 Chamfer Edges，使它們作用於同一組相連邊。

## 輸入限制

索引必須對應目前的來源幾何。幾何經過布林或其他編輯後須重新確認索引。

## 相關 Node

[BRep Topology](brep-topology.md)、[Fillet Edges](fillet-edges.md)、[Chamfer Edges](chamfer-edges.md)。
