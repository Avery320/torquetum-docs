---
title: "Mesh Frustum"
description: "依底面、頂面半徑及高度建立封閉的圓台網格。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 60
inputs:
  - name: "Plane"
    type: "Plane"
    description: "底面中心與方向，省略時使用 World XY。"
  - name: "Bottom Radius"
    type: "Number"
    description: "底面半徑。"
    defaultValue: "1"
  - name: "Top Radius"
    type: "Number"
    description: "頂面半徑，設為 0 可建立錐體。"
    defaultValue: "1"
  - name: "Height"
    type: "Number"
    description: "沿平面法向的高度。"
    defaultValue: "1"
  - name: "Sides"
    type: "Number"
    description: "圓周分段數。"
    defaultValue: "32"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "封閉的圓台、圓柱或圓錐三角網格。"
---

## 使用方式

令上下半徑相等可建立圓柱，令 Top Radius 為 0 可建立圓錐。調整 Sides 改變圓周的多邊形解析度。

## 輸入限制

Bottom Radius 與 Height 大於 0，Top Radius 不小於 0，Sides 為至少 3 的整數。

## 相關 Node

[Mesh Box](mesh-box.md)、[Cylinder](../brep/cylinder.md)、[Cone](../brep/cone.md)。
