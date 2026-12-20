---
title: "Mesh from Points"
description: "將按邊界順序排列的共面點建立為三角網格。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 30
inputs:
  - name: "Points"
    type: "Point List"
    description: "多邊形邊界的有序點，每個分支代表一個邊界。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "填滿多邊形區域的平面三角網格。"
---

## 使用方式

例如將 `(0, 0, 0)`、`(1, 0, 0)`、`(1, 1, 0)` 與 `(0, 1, 0)` 依序接到 Points。節點會閉合邊界並建立平面 Mesh，可 Preview、Bake 或接入 Mesh 操作。

## 輸入限制

每個邊界至少有三個不同且不共線的共面點，依邊界順序排列且不可自交。閉合時不需要重複第一點。任意散佈的點雲需要先取得有效邊界。

## 相關 Node

[Surface from Points](../surface/surface-from-points.md)、[Construct Polyline](../curve/construct-polyline.md)。
