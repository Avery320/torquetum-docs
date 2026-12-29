---
title: Geometry
description: 接收多種正式幾何資料，驗證後保留原始 Data Tree，供後續幾何操作、預覽與 Bake 使用。
groupId: parameter
group: Parameter
groupOrder: 30
category: Geometry Data
order: 260
inputs:
  - name: Geometry
    type: "Geometry Tree"
    description: 以 Tree 方式接收 Point、Plane、Curve、Mesh、Surface、BRep、Geometry Group 或 Cross Section。
outputs:
  - name: Geometry
    type: "Geometry Tree"
    description: 通過驗證的原始幾何，預設保留分支路徑與項目順序。
---

## 使用方式

將幾何輸出接到 Geometry，可集中傳遞不同型別的幾何，並使用此節點的 Preview 或 Bake。未接入資料時輸出空 Data Tree，不會建立預設模型。

此節點不會選取 Workspace 物件；引用場景中的幾何請使用 [Set Geometry](set-geometry.md)。

## 輸入限制

Number、Boolean、Text、Color、Vector、Interval 與 Transform 不屬於此輸入接受的 Geometry。不符合型別的項目會在原位置留空並標示錯誤，其他通過驗證的資料仍可使用。

Geometry Group 會保留為一筆群組幾何，不會自動拆開。此節點也不會把 BRep 轉成 Mesh；後續 Node 仍需符合各自的輸入型別。

## 範例

將 Point XYZ 與 Circle 分別接到 [Merge](../list/merge.md) 的不同輸入，再將 Merge 的 Tree 接入 Geometry，可在同一個 Data Tree 傳遞點與圓。Geometry 輸入只接受一條連線，不直接疊接多個來源。需要分開限定型別時，改用 [Point](point.md) 或 [Curve](curve.md)。
