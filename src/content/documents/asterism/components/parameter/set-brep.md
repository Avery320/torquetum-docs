---
title: Set BRep
description: 從 Workspace 引用來源中篩選正式 BRep，保留模型定義與階層路徑並輸出 Data Tree。
groupId: parameter
group: Parameter
groupOrder: 30
category: Workspace Reference
order: 210
outputs:
  - name: BRep
    type: "BRep Tree"
    description: 引用來源中符合 BRep 型別的資料，已包含場景變換。
controls:
  - name: Set Selection
    type: Button
    description: 將目前 Workspace 選取的物件及其子物件設為引用來源。
  - name: Clear
    type: Button
    description: 清除引用，不刪除來源物件。
---

## 使用方式

例如將 Center Box 的結果 Bake 到 Workspace，選取該物件後按 Set Selection，再連接 [BRep](brep.md) 或其他 BRep 操作。支援多選、Preview 與 Bake。

重新計算時會解析來源目前的幾何與場景變換。要改用其他來源，需重新選取並按 Set Selection。

## 輸入限制

非 BRep 資料與空分支會略過；沒有符合資料時回報錯誤。不會自動將 Mesh 轉成 BRep，或將 Surface 封閉為實體；後續需要 Solid 的操作仍會檢查相應條件。

`.3dm` 的 Rhino BRep 若已匯入為顯示網格，應使用 [Set Mesh](set-mesh.md)。此節點不會由網格重建原始 Rhino BRep。

會走訪 Workspace 子物件，但不拆解 Geometry Group 資料。完整引用規則見 [Set Geometry](set-geometry.md)。
