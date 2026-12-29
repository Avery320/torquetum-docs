---
title: "Region Union"
description: "將一組共面封閉區域做平面布林聯集。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 290
inputs:
  - name: "Regions A"
    type: "Curve or Surface or BRep List"
    description: "欲合併的封閉平面 Curve、平面 Surface 或單面 BRep 清單。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
outputs:
  - name: "Surfaces"
    type: "Surface List"
    description: "合併後的平面區域曲面清單。"
  - name: "Boundaries"
    type: "Curve Tree"
    description: "每個輸出區域所對應的外框及孔洞曲線分支。"
---

## 使用方式

將多個部分重疊的封閉輪廓或平面 Surface 接入 Regions A，以形成聯集區域。互不相連的區域會保留各自的 Surface。可使用 Boundaries 取得圖形輪廓，或接入 Area 計算面積。

可提供 Plane 作為區域運算的參考平面，來源輪廓須能形成有效平面填充區域。

## 輸入限制

輸入必須是有效的平面區域並共用同一幾何平面，曲線須封閉且可建立面。

## 相關 Node

[Region Difference](region-difference.md)、[Region Intersection](region-intersection.md)、[Boundary Surface](../surface/boundary-surface.md)、[Area](../surface/area.md)。
