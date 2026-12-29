---
title: "Trim Curve"
description: "依平面區域或實體 BRep 的邊界裁切 Curve，取得位於內部或外部的部分。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 720
inputs:
  - name: "Curve"
    type: "Curve"
    description: "待裁切的 Curve。"
  - name: "Region or BRep"
    type: "Curve, Surface or BRep"
    description: "作為裁切範圍的有效封閉平面 Curve、平面 Surface 或 BRep。"
  - name: "Inside"
    type: "Boolean"
    description: "true 保留內部片段，false 保留外部片段。"
    defaultValue: "true"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "符合選定內外條件的 Curve 片段清單。"
---

## 使用方式

把要過濾的曲線接到 Curve，再接入封閉輪廓或 Box 作為 Region or BRep。Inside 可切換保留邊界內外的線段，結果用於依區域限制路徑。

## 輸入限制

Curve 作為區域時需能建立有效封閉平面面域。BRep 裁切使用可求交及分類的形狀。無交集且全部位於被排除區域時可能得到空清單。

## 相關 Node

[Curve | Surface, BRep or Mesh](../intersect/curve-surface-or-brep.md)、[Shatter](shatter.md)、[Region Intersection](../intersect/region-intersection.md)。
