---
title: "Mesh Edges"
description: "依相鄰邏輯面數量分類並輸出網格拓撲邊。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 260
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "待分析的 Mesh。"
outputs:
  - name: "Naked"
    type: "Curve List"
    description: "只有一個相鄰面的邊界線段。"
  - name: "Interior"
    type: "Curve List"
    description: "由兩個面共用的內部邊線段。"
  - name: "Non-Manifold"
    type: "Curve List"
    description: "由超過兩個面共用的非流形邊線段。"
---

## 使用方式

連接 Mesh，分別預覽三組拓撲邊即可定位開口、一般內部邊及非流形區域。邏輯四邊面的內部渲染對角線不會列入拓撲邊。可搭配 Mesh Topology 查看邊對應的面索引。

## 相關 Node

[Mesh Topology](mesh-topology.md)、[Edit Mesh](edit-mesh.md)。
