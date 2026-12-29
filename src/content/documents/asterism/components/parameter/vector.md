---
title: Vector
description: 驗證並傳遞三分量 Vector Data Tree，保留向量的方向與長度，不進行單位化。
groupId: parameter
group: Parameter
groupOrder: 30
category: Geometry Data
order: 280
inputs:
  - name: Vector
    type: "Vector Tree"
    description: 以 Tree 方式接收三分量有限向量。
outputs:
  - name: Vector
    type: "Vector Tree"
    description: 通過驗證的 Vector，預設保留輸入的分支路徑與項目順序。
---

## 使用方式

將 Vector XYZ 或其他向量輸出接到 Vector，再傳遞給移動、方向或向量計算節點。未接入資料時輸出空 Data Tree。

## 輸入限制

每筆資料必須有三個有限數值分量。此節點不會單位化向量；零向量可通過這裡的驗證，但要求方向的後續操作仍可能拒絕零向量。不符合型別的項目會在原位置留空並標示錯誤，其他通過驗證的資料仍可使用。

Point 幾何不會自動轉成 Vector。Vector 是數值向量，不屬於可預覽或 Bake 的 Geometry，因此此節點本身不提供 Preview 或 Bake，也沒有對應的 Set Vector。

## 相關 Node

[Point](point.md)、[Geometry](geometry.md)、[Panel](panel.md)。
