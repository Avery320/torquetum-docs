---
title: Set Mesh
description: 從 Workspace 引用來源中篩選正式 Triangle Mesh，輸出保留階層路徑的 Mesh Data Tree。
groupId: parameter
group: Parameter
groupOrder: 30
category: Workspace Reference
order: 190
outputs:
  - name: Mesh
    type: "Mesh Tree"
    description: 引用來源中符合 Triangle Mesh 型別的資料，已包含場景變換。
controls:
  - name: Set Selection
    type: Button
    description: 將目前 Workspace 選取的物件及其子物件設為引用來源。
  - name: Clear
    type: Button
    description: 清除引用，不刪除來源物件。
---

## 使用方式

選取 Workspace 中的網格，或包含網格的模型根節點／圖層群組，按 Set Selection，再連接 [Mesh](mesh.md) 或其他網格操作。支援多選、Preview 與 Bake。

引用會跟隨來源幾何及場景變換。單純改變 Workspace 選取不會更換引用，需再次按 Set Selection。

## 輸入限制

非 Triangle Mesh 資料與空分支會略過；沒有符合資料時回報錯誤。此節點不要求封閉網格，但不會修補網格，後續 Slice 或 Boolean 仍有自己的拓撲限制。

`.3dm` 曲面／BRep 的顯示網格匯入為專案 Triangle Mesh 後，可由此節點引用。Workspace 中保存為正式 Surface 或 BRep 的資料不會在這裡自動網格化，需明確使用 Mesh BRep 轉換。

會走訪 Workspace 子物件，但不拆解 Geometry Group 資料。完整引用規則見 [Set Geometry](set-geometry.md)。
