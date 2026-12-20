---
title: "BRep Topology"
description: "查詢 Surface 或 BRep 的面、邊、頂點、Wire 與實體之間的拓樸關係。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 150
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要查詢拓樸的 Surface 或 BRep。"
  - name: "Relation"
    type: "Text"
    description: "All 讀取完整資訊，其他模式依指定面、邊或頂點查詢關聯索引。"
    defaultValue: "All"
    options: "All / Face Edges / Edge Faces / Vertex Edges。接線值為 all / face-edges / edge-faces / vertex-edges。"
  - name: "Indices"
    type: "Number List"
    description: "Relation 不是 All 時，依所選模式提供來源對應的零起始索引清單。"
    defaultValue: "[]"
outputs:
  - name: "summary"
    type: "Value"
    description: "目前拓樸各類元素的摘要。"
  - name: "faceAdjacency"
    type: "Value"
    description: "面與相鄰面之間的連接關係。"
  - name: "edgeFaceMap"
    type: "Value"
    description: "各邊與使用該邊的面之間的關係。"
  - name: "vertexEdgeMap"
    type: "Value"
    description: "各頂點與相連邊之間的關係。"
  - name: "faceInfo"
    type: "Value"
    description: "各面的拓樸與幾何資訊。"
  - name: "edgeInfo"
    type: "Value"
    description: "各邊的拓樸與幾何資訊。"
  - name: "containment"
    type: "Value"
    description: "形狀及子形狀間的包含關係。"
  - name: "wireInfo"
    type: "Value"
    description: "Wire 的拓樸資訊及所屬面。"
  - name: "Related Indices"
    type: "Number List"
    description: "依 Relation 查詢的相關面或邊索引清單。"
---

## 使用方式

以 All 模式檢視完整拓樸資訊。需要取得某個面的邊時選 Face Edges，接入該面的 Index，再將 Related Indices 接至邊編輯工具。Edge Faces 與 Vertex Edges 可依同樣方式查詢相連元素。

## 輸入限制

完整資訊在 All 模式輸出，指定 Relation 的模式則輸出 Related Indices。索引只對應目前的來源幾何，修改拓樸後需重新查詢。

## 相關 Node

[Deconstruct BRep](deconstruct-brep.md)、[Fillet Edges](fillet-edges.md)、[Chamfer Edges](chamfer-edges.md)。
