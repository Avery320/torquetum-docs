---
title: "Surface Slice In Step Pattern"
description: "沿 Direction 循環套用正值間距，切片 Surface 或 BRep。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 30
inputs:
  - name: "Shape"
    type: "Surface or BRep"
    description: "單一曲面、殼體或實體。"
  - name: "Steps"
    type: "Number List"
    description: "非空的正間距清單，依順序循環套用。"
    defaultValue: "0.1 m"
  - name: "Direction"
    type: "Vector"
    description: "切片平面法線，會單位化。"
    defaultValue: "[0, 1, 0]"
outputs:
  - name: "Sections"
    type: "Curve List"
    description: "依原生切片結果保存的正式 Curve，不是網格折線。"
---

## 使用方式

Steps 為 `[0.1, 0.2]` 時，切片間距依 0.1、0.2、0.1、0.2 循環直到模型範圍結束。每個分支各自套用 Steps。

輸出與 Surface Slice 相同，可 Preview、Bake 或接續 Curve 操作。

## 相關 Node

[Surface Slice](brep-slice.md)、[Mesh Slice](mesh-slice.md)、[Length](../curve/curve-length.md)。
