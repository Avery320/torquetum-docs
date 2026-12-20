---
title: "Construct Triangle Mesh"
description: "使用頂點與三角形索引清單建立正式 Triangle Mesh，不進行自動補面或拓撲修復。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 10
inputs:
  - name: "Vertices"
    type: "Point List"
    description: "依索引順序排列的非空頂點清單。"
  - name: "Triangle Indices"
    type: "Value List"
    description: "非空三角形清單；每項為包含三個頂點索引的陣列，例如 [0, 1, 2]。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "以給定頂點及索引組裝的 Triangle Mesh。"
---

## 使用方式

Vertices 的第一個點索引為 0。Triangle Indices 每筆指定一個三角形，三個索引的順序決定面朝向。每個 Data Tree 分支分開組裝。

例如將 Mesh Plane 接到 Deconstruct Triangle Mesh，再把 Vertices 與 Triangle Indices 分別接入此節點，即可用相同頂點與三角形重建網格。結果支援 Preview 與 Bake。

## 輸入限制

兩個清單都不可為空。每個索引必須是非負整數且小於頂點數，每筆必須剛好有三個索引；不接受四邊面。Panel 中的文字不會自動解析為索引陣列。

此節點不移除重複點、不焊接、不檢查或修補封閉流形，也不建立 UV 與頂點法線。幾何通過組裝不代表能接續實體 Boolean。

## 相關 Node

[Deconstruct Triangle Mesh](deconstruct-triangle-mesh.md)、[Mesh Plane](mesh-plane.md)、[Face Normals](face-normals.md)。
