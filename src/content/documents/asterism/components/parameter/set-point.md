---
title: Set Point
description: 從 Workspace 引用來源中篩選正式 Point，輸出保留階層路徑的 Point Data Tree。
groupId: parameter
group: Parameter
groupOrder: 30
category: Workspace Reference
order: 160
outputs:
  - name: Point
    type: "Point Tree"
    description: 引用來源中符合 Point 型別的資料，位置已包含場景變換。
controls:
  - name: Set Selection
    type: Button
    description: 將目前 Workspace 選取的物件及其子物件設為引用來源。
  - name: Clear
    type: Button
    description: 清除引用，不刪除來源物件。
---

## 使用方式

選取 Workspace 中的點或包含點的模型／圖層群組，按 Set Selection，再將 Point 接到 [Point](point.md) 或後續點操作。可多選來源，並使用此節點的 Preview 與 Bake。

例如先將 Point XYZ 的結果 Bake 到 Workspace，再選取該物件並設定引用。來源更新後會取得目前幾何；要更換來源，需再次按 Set Selection。

## 輸入限制

引用中的非 Point 資料會被略過，空分支不輸出；若沒有任何符合的 Point，會回報錯誤。此節點不會取出 Curve 端點、Plane／Frame 原點或 Mesh 頂點。

會走訪 Workspace 子物件，但不解構 Geometry Group 資料中的成員；群組內的點需先明確解構。完整引用與分支規則見 [Set Geometry](set-geometry.md)。
