---
title: "Curve Nearest Object"
description: "從候選幾何集合尋找距曲線最近的對象及對應位置。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 630
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Geometry"
    type: "Geometry List"
    description: "參與運算的幾何清單。"
outputs:
  - name: "Point A"
    type: "Point"
    description: "Point A 的點。"
  - name: "Point B"
    type: "Point"
    description: "Point B 的點。"
  - name: "Distance"
    type: "Number"
    description: "距離，使用 Project 長度單位。"
  - name: "Index"
    type: "Number"
    description: "最近對象在候選幾何清單中的零起算索引。"
---

## 使用方式

將 Curve 及 Geometry 清單接入。輸出曲線上的 Point A、候選幾何上的 Point B、最小 Distance 與來源 Index，可用來在工作區的物件集合中尋找最近者。
