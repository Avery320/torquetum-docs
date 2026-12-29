---
title: "Sphere 4Pt"
description: "由四個非共面點定義球面及球心半徑。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 50
inputs:
  - name: "Point 1"
    type: "Point"
    description: "Point 1 的點。"
  - name: "Point 2"
    type: "Point"
    description: "Point 2 的點。"
  - name: "Point 3"
    type: "Point"
    description: "Point 3 的點。"
  - name: "Point 4"
    type: "Point"
    description: "Point 4 的點。"
outputs:
  - name: "Center"
    type: "Point"
    description: "中心位置。"
  - name: "Radius"
    type: "Number"
    description: "半徑，使用 Project 長度單位。"
  - name: "Sphere"
    type: "Surface"
    description: "Sphere 的曲面。"
---

## 使用方式

將四個空間點接入。球面穿過四點，輸出 Center、Radius 和 Sphere 精確表面。

## 輸入限制

四點須非共面且能定義唯一的有效球。
