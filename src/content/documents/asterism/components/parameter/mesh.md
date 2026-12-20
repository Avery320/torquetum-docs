---
title: Mesh
description: 驗證並傳遞 Triangle Mesh Data Tree，保留既有網格資料，不重新建立拓撲或轉換幾何型別。
groupId: parameter
group: Parameter
groupOrder: 30
category: Geometry Data
order: 120
inputs:
  - name: Mesh
    type: "Mesh Tree"
    description: 以 Tree 方式接收專案正式的 Triangle Mesh 幾何。
outputs:
  - name: Mesh
    type: "Mesh Tree"
    description: 通過驗證的 Triangle Mesh，預設保留輸入的分支路徑與項目順序。
---

## 使用方式

將建立網格的 Node 或 [Set Mesh](set-mesh.md) 接入 Mesh，再接續網格操作。此節點支援 Preview 與 Bake；未接入資料時輸出空 Data Tree。

## 輸入限制

此節點不要求網格一定封閉，但 Mesh Slice、Boolean 等後續操作可能要求有效的封閉流形網格。這裡通過型別驗證不代表已滿足那些條件，也不會修補網格。

BRep 與 Surface 不會自動轉成 Mesh；需要時先明確使用 Mesh BRep 轉換。不符合型別的項目會在原位置留空並標示錯誤，其他通過驗證的資料仍可使用。

## 相關 Node

[Set Mesh](set-mesh.md)、[Geometry](geometry.md)、[BRep](brep.md)、[Surface](surface.md)。
