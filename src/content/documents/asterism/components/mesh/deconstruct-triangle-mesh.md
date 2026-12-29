---
title: "Deconstruct Triangle Mesh"
description: "讀取頂點、渲染三角面、邏輯面、頂點色彩及法向量。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 220
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "要操作的正式 Triangle Mesh。"
outputs:
  - name: "Vertices"
    type: "Point List"
    description: "依網格儲存順序輸出的頂點；不合併重複位置。"
  - name: "Draw Triangle Indices"
    type: "Value List"
    description: "底層渲染所用的三角面索引清單。"
  - name: "Faces"
    type: "Value List"
    description: "每筆三或四個頂點索引的邏輯面資料。"
  - name: "Vertex Colors"
    type: "Color List"
    description: "依頂點排列的色彩，來源沒有色彩時為空清單。"
  - name: "Normals"
    type: "Vector List"
    description: "網格已保存的逐頂點法線；來源沒有法線時輸出空清單。"
---

## 使用方式

將 Vertices 和 Faces 接到 Construct Triangle Mesh 可重組包括四邊面在內的邏輯面，Vertex Colors 可保留顏色。Draw Triangle Indices 是渲染用三角面索引，可用於逐三角形計算。Normals 依頂點次序排列。

## 輸入限制

UV 與材質分組等資料仍由原 Mesh 管理，透過建構元件重組時應依其支援的屬性接線。

## 相關 Node

[Construct Triangle Mesh](construct-triangle-mesh.md)、[Face Normals](face-normals.md)、[Mesh 參數](../parameter/mesh.md)。
