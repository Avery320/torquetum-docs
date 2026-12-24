---
title: "Point Distances"
description: "計算一個查詢點至 Point List 每一項的空間距離。"
groupId: point
group: Point
groupOrder: 40
category: "Measure"
order: 70
inputs:
  - name: "Points"
    type: "Point List"
    description: "依原順序提供候選點清單。"
  - name: "Point"
    type: "Point"
    description: "距離量測的參考點，未連線時使用原點。"
    defaultValue: "(0, 0, 0)"
outputs:
  - name: "Distances"
    type: "Number List"
    description: "依候選點原順序排列的距離清單，使用 Project 長度單位。"
---

## 使用方式

將 Point List 接至 Points，查詢位置接至 Point，再將 Distances 接到 Panel 或 Sort Numbers。輸出與原始清單同長且順序一致，可用於篩選指定距離以內的項目。

## 輸入限制

距離為歐氏距離，空清單輸出空清單。

## 相關 Node

[Point Distance](point-distance.md)、[Closest Points](closest-points.md)、[Cull Pattern](../list/by-pattern.md)。
