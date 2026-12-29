---
title: Point
description: 接收 Point 或取 Plane 的原點，保留 Data Tree 的分支與順序。
groupId: parameter
group: Parameter
groupOrder: 30
category: Geometry Data
order: 270
inputs:
  - name: Point
    type: "Point Tree"
    description: 以 Tree 方式接收 Point 或 Plane，Plane 會以其原點傳入。
outputs:
  - name: Point
    type: "Point Tree"
    description: 通過驗證的 Point，預設保留輸入的分支路徑與項目順序。
---

## 使用方式

例如將 Point XYZ 接入 Point，再接到後續需要點的操作。此節點支援 Preview 與 Bake；未接入資料時輸出空 Data Tree。

要引用 Workspace 中的點，使用 [Set Point](set-point.md) 再接入此節點。

## 輸入限制

Point 和 Plane 可放在同一棵 Tree。不符合型別的項目會在原位置留空並標示錯誤，其他通過驗證的資料仍可使用。Vector 可用分量建立 Point，Curve 的端點可用 End Points 取得。

## 相關 Node

[Geometry](geometry.md)、[Vector](vector.md)、[Set Point](set-point.md)、[Panel](panel.md)。
