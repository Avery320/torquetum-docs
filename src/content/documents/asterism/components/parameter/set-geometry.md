---
title: Set Geometry
description: 引用 Workspace 選取物件及其子物件中的正式幾何，依場景階層輸出 Data Tree。
groupId: parameter
group: Parameter
groupOrder: 30
category: Workspace Reference
order: 150
outputs:
  - name: Geometry
    type: "Geometry Tree"
    description: 引用物件中的各種正式幾何，包含套用場景變換後的位置與方向。
controls:
  - name: Set Selection
    type: Button
    description: 將目前 Workspace 選取的物件設為引用來源，支援多選。
  - name: Clear
    type: Button
    description: 清除節點的引用，不刪除 Workspace 中的來源物件。
---

## 使用方式

1. 在 Workspace 選取一個或多個幾何物件，也可選取包含幾何的模型根節點或圖層群組。
2. 按下 Set Selection，將選取物件記錄為此節點的引用來源。
3. 將 Geometry 接到後續操作；也可使用此節點的 Preview 或 Bake。

節點引用來源物件，不另存一份幾何快照。來源幾何或場景變換更新後，重新計算會取得目前資料。單純改變 Workspace 選取不會更換引用，需再次按下 Set Selection。

## 輸入限制

此節點沒有輸入插孔。未設定來源，或來源中沒有可用幾何時，會回報錯誤而沒有有效輸出。刪除來源後該引用無法再解析；可重新選取其他物件並按 Set Selection。

預設依選取順序與 Workspace 子物件階層建立分支。共同選取父物件與其子物件時，引用會保留父物件，避免重複走訪子物件。沒有幾何的分支不輸出。

Workspace 的模型／圖層群組會遞迴走訪；Geometry Group 資料本身則保留為一筆群組幾何，不會自動解構。此節點只引用匯入或建立後的正式資料，不會恢復原始檔案中尚未支援的幾何形式。

## 相關 Node

[Geometry](geometry.md)、[Set Point](set-point.md)、[Set Curve](set-curve.md)、[Set Mesh](set-mesh.md)、[Set Surface](set-surface.md)、[Set BRep](set-brep.md)、[Set Plane](set-plane.md)。
