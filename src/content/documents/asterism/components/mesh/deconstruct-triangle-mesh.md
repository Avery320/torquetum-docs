---
title: "Deconstruct Triangle Mesh"
description: "讀取 Triangle Mesh 的頂點、三角形索引與已保存的頂點法線，不重新計算法線。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 100
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "要操作的正式 Triangle Mesh。"
outputs:
  - name: "Vertices"
    type: "Point List"
    description: "依網格儲存順序輸出的頂點；不合併重複位置。"
  - name: "Triangle Indices"
    type: "Value List"
    description: "每項為三個零起算頂點索引，例如 [0, 1, 2]。"
  - name: "Normals"
    type: "Vector List"
    description: "網格已保存的逐頂點法線；來源沒有法線時輸出空清單。"
---

## 使用方式

接入 Mesh，Vertices 與 Triangle Indices 可接到 Construct Triangle Mesh，重建相同頂點與三角形資料。非索引網格會依頂點順序，每三個頂點形成一個三角形。

Normals 若存在，依 Vertices 順序對應；不是每個三角形的法線。需要重新計算面法線請使用 Face Normals。Vertices 支援 Preview 與 Bake。

## 輸入限制

不輸出 UV、材質分組或頂點顏色。透過 Construct Triangle Mesh 重建時只使用頂點與索引，不會一併帶回這些屬性或法線。

## 相關 Node

[Construct Triangle Mesh](construct-triangle-mesh.md)、[Face Normals](face-normals.md)、[Mesh 參數](../parameter/mesh.md)。
