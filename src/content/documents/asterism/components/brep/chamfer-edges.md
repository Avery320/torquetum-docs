---
title: "Chamfer Edges"
description: "以指定距離將 BRep 邊轉為倒角面。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 300
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要操作的 Surface 或 BRep。索引須對應到此來源的拓樸。"
  - name: "Edge Indices"
    type: "Number List"
    description: "來源 Edge 的零起始索引清單，不可重複。"
  - name: "Distance"
    type: "Number"
    description: "共同倒角距離，正值，使用專案長度單位。"
    defaultValue: "1"
  - name: "Edge Distances"
    type: "Number List"
    description: "選用。依 Edge Indices 順序提供各邊的正值倒角距離。"
    defaultValue: "[]"
  - name: "Tangent Chain"
    type: "Boolean"
    description: "啟用時依切線條件擴充所選邊。"
    defaultValue: "false"
  - name: "Tangent Angle"
    type: "Number"
    description: "切線鏈所使用的角度容差，0 至 180 度。"
    defaultValue: "1"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "操作完成後的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "原本與結果拓樸間的生成、修改及刪除關係。"
---

## 使用方式

連接需要倒角的 BRep 及邊索引，設定 Distance 並檢視新面。需要各邊不同距離時接入 Edge Distances，也可先查詢一整段相連邊。

## 輸入限制

距離須大於 0。使用 Edge Distances 時須與邊數一致並關閉 Tangent Chain。過大的倒角距離可能使幾何無法建立。

## 相關 Node

[BRep Topology](brep-topology.md)、[Fillet Edges](fillet-edges.md)、[Tangent Chain](tangent-chain.md)。
