---
title: "Spatial Deform"
description: "依控制點及影響半徑對附近幾何位置施加平滑位移。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 380
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Displacements"
    type: "Vector List"
    description: "Displacements 的向量清單。"
  - name: "Influence Radius"
    type: "Number"
    description: "Influence Radius 的數值，使用 Project 長度單位。"
    defaultValue: "1"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
---

## 使用方式

Points 與 Displacements 一對一對應，Influence Radius 決定每個控制的作用域。元件在位置相關的半徑內計算位移，適合調整局部造型。

## 輸入限制

控制點須相異且各有一個有限位移，半徑須為正數。
