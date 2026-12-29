---
title: "Construct Triangle Mesh"
description: "由頂點、三角或四邊面索引及選填的頂點色彩建立 Mesh。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 10
inputs:
  - name: "Vertices"
    type: "Point List"
    description: "依索引順序排列的非空頂點清單。"
  - name: "Faces"
    type: "Value List"
    description: "各邏輯面包含三個或四個依序排列的頂點索引；可接 Mesh Triangle 或 Mesh Quad。"
  - name: "Vertex Colors"
    type: "Color List"
    description: "選填的頂點色彩清單，依頂點次序循環套用。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "以給定頂點及索引組裝的 Triangle Mesh。"
---

## 使用方式

Vertices 的第一個點索引為 0。使用 Mesh Triangle 或 Mesh Quad 建立 Faces，也可接入每面三個或四個索引的資料。面內的索引順序決定繞序。邏輯四邊面在渲染時由兩個三角面表示。可另接 Vertex Colors，依頂點次序套用色彩清單。

## 輸入限制

頂點及面須有效，索引為非負整數且小於頂點數。若只接三個點而未指定 Faces，預設建立一個三角面。組裝結果不保證封閉、流形或具有有效法向量。

## 相關 Node

[Mesh Triangle](triangle.md)、[Mesh Quad](quad.md)、[Deconstruct Triangle Mesh](deconstruct-triangle-mesh.md)。
