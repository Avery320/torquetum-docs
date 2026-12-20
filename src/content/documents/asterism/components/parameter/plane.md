---
title: Plane
description: 傳遞 Plane，或在 Point 的位置建立與世界 XY 軸對齊的 Plane。
groupId: parameter
group: Parameter
groupOrder: 30
category: Geometry Data
order: 100
inputs:
  - name: Plane
    type: "Plane Tree"
    description: 以 Tree 方式接收 Plane 或 Point。
outputs:
  - name: Plane
    type: "Plane Tree"
    description: 通過驗證的 Plane，預設保留輸入的分支路徑與項目順序。
---

## 使用方式

例如將 XY Plane 接入 Plane，再連接 Circle 的 Plane 輸入。此節點支援 Preview 與 Bake；未接入資料時輸出空 Data Tree，不會自動補上 World XY。

引用 Workspace 已有的 Plane 請使用 [Set Plane](set-plane.md)。

## 輸入限制

Plane 會保留原始座標軸。Point 會成為新 Plane 的原點，軸向採世界 XY。不符合型別的項目會在原位置留空並標示錯誤，其他通過驗證的資料仍可使用。

## 相關 Node

[Set Plane](set-plane.md)、[Geometry](geometry.md)、[Point](point.md)。
