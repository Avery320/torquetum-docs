---
title: "Contour"
description: "按間距或明確平面偏移對 Mesh、Surface 或 BRep 進行系列切片。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 50
inputs:
  - name: "Shape"
    type: "Mesh, Surface or BRep"
    description: "參與幾何運算的形體。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Spacing"
    type: "Number"
    description: "Spacing 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "1"
  - name: "Plane Offsets"
    type: "Number List"
    description: "Plane Offsets 的數值清單，使用 Project 長度單位。"
outputs:
  - name: "Contours"
    type: "Curve Tree"
    description: "Contours 的曲線，保留 Data Tree 分支。"
  - name: "Section Planes"
    type: "Plane List"
    description: "Section Planes 的平面清單。"
---

## 使用方式

Plane 定義基準切片方向，以 Spacing 控制規則切片。可改接 Plane Offsets 明確指定沿法向量的切片位置，此時不使用 Spacing。Contours 以每個 Section Plane 一個分支輸出。

## 輸入限制

自動切片間距須為正數，偏移量依 Project 長度單位。
