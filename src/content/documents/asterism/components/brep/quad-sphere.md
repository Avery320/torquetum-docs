---
title: "Quad Sphere"
description: "以六片四邊有理曲面建立封閉球形 BRep。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 40
inputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Radius"
    type: "Number"
    description: "半徑，使用 Project 長度單位，至少 0。"
    defaultValue: "1"
outputs:
  - name: "BRep"
    type: "BRep"
    description: "原生 BRep 形體。"
---

## 使用方式

指定 Plane 及 Radius，建立具有六個曲面片的球形拓撲。較適合在球面上分區建立 UV 網格或進行曲面控制操作。

## 輸入限制

半徑須為正數。
