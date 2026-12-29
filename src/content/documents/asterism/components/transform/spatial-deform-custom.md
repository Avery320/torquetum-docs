---
title: "Spatial Deform (Custom)"
description: "為每個空間變形控制點指定個別的影響半徑。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 390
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
  - name: "Influence Radii"
    type: "Number List"
    description: "Influence Radii 的數值清單，使用 Project 長度單位。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
---

## 使用方式

接入 Geometry、Points、Displacements 與 Influence Radii。各控制點以自己的半徑限制及衰減影響區域，可用於建立多處不同大小的局部變形。

## 輸入限制

控制點須相異，位移及半徑需與控制點對應，所有半徑為正值。
