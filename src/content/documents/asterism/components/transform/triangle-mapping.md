---
title: "Triangle Mapping"
description: "依兩組三角頂點建立對應的三角形空間變換。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 120
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Source Triangle"
    type: "Point List"
    description: "Source Triangle 的點清單。"
  - name: "Target Triangle"
    type: "Point List"
    description: "Target Triangle 的點清單。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Transform"
    type: "Transform"
    description: "空間變換資料。"
---

## 使用方式

Source Triangle 與 Target Triangle 各包含三個依序排列的點，順序決定一對一對應。將 Geometry 接入，輸出依三角形基底變換後的幾何及 Transform。

## 輸入限制

兩組三角形頂點均須有效且不共線。
