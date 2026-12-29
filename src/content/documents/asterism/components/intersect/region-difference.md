---
title: "Region Difference"
description: "從一組平面區域內扣除另一組共面區域。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 300
inputs:
  - name: "Regions A"
    type: "Curve or Surface or BRep List"
    description: "作為基底的封閉平面區域清單。"
  - name: "Regions B"
    type: "Curve or Surface or BRep List"
    description: "要從 Regions A 扣除的共面平面區域清單。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
outputs:
  - name: "Surfaces"
    type: "Surface List"
    description: "扣除後的平面曲面清單。"
  - name: "Boundaries"
    type: "Curve Tree"
    description: "每個輸出區域的外框與孔洞曲線 Data Tree。"
---

## 使用方式

例如 Regions A 接入矩形，Regions B 接入矩形內的圓形，即可在矩形區域建立圓孔。若扣除後形成數個分離區域，Surfaces 會包含各個區域。

可指定 Plane 作為區域差集的共用參考平面。

## 輸入限制

兩組輸入須為有效封閉平面 Curve、Surface 或單面 BRep，且位於同一平面。

## 相關 Node

[Region Union](region-union.md)、[Region Intersection](region-intersection.md)、[Boundary Surface](../surface/boundary-surface.md)、[Area](../surface/area.md)。
