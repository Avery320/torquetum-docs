---
title: "Object State"
description: "查詢目前播放時間的工件存在狀態、位姿、父物件及幾何引用。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Object
order: 20
inputs:
  - name: "Object Reference"
    type: "Object Reference"
    description: "要操作的 Station Workspace 工件引用，可包含多個物件 ID。"
outputs:
  - name: "Exists"
    type: "Boolean List"
    description: "各引用物件在目前時間是否存在。"
  - name: "Plane"
    type: "Plane List"
    description: "各存在物件在 Project 座標中的有效位姿。"
  - name: "Parent"
    type: "Value List"
    description: "目前附著的 Frame 或工件引用。未附著時為空值。"
  - name: "Geometry Reference"
    type: "Value List"
    description: "各工件目前的 Geometry 資源引用。"
---

## 使用方式

連接 [Object Reference](object-reference.md) 或 Create Object 輸出的引用。播放及時間跳轉時，輸出會反映該時刻的有效工件狀態。可將 Plane 接至後續幾何元件，或用 Exists 判斷工件是否仍可操作。

輸出按照輸入的物件順序排列。已刪除或不存在的物件，其 Plane、Parent 與 Geometry Reference 為空值。
