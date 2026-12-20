---
title: "Surface from Points"
description: "將按邊界順序排列的共面點建立為有界平面 Surface。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 30
inputs:
  - name: "Points"
    type: "Point List"
    description: "多邊形邊界的有序點，每個分支代表一個邊界。"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "由多邊形外框界定的平面曲面。"
---

## 使用方式

例如依序接入矩形的四個角點，節點會連接各點並閉合首尾，建立一張平面 Surface。結果可 Preview、Bake 或接到 Area 量測面積。

## 輸入限制

每個邊界至少有三個不同且不共線的共面點，邊界不可自交，閉合時不需再次加入第一點。含孔洞的曲面可改用 Boundary Surface 並提供封閉曲線。

## 相關 Node

[Boundary Surface](boundary-surface.md)、[Area](area.md)、[Mesh from Points](../mesh/mesh-from-points.md)。
