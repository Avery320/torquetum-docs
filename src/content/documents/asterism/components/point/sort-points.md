---
title: "Sort Points"
description: "依 X、Y、Z 世界座標遞增排序 Point List。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 210
inputs:
  - name: "Points"
    type: "Point List"
    description: "欲排序的點清單。"
outputs:
  - name: "Points"
    type: "Point List"
    description: "排序後的點清單。"
  - name: "Source Indices"
    type: "Number List"
    description: "對應來源清單的零起算索引。"
---

## 使用方式

先比較 X。X 相同時比較 Y，兩者相同時比較 Z。例如 (2, 0, 0)、(0, 3, 0)、(0, 1, 0) 會依序得到 (0, 1, 0)、(0, 3, 0)、(2, 0, 0)。每個分支分開排序。

Source Indices 同步輸出排序後各點的原始索引，遇到重複座標仍保留各自的來源位置。

## 輸入限制

點的座標必須有限。排序基準採世界座標。若需要任意 Plane 的局部排序基準，可先利用 Plane Coordinates 取得局部資料。

## 相關 Node

[Deconstruct Point](deconstruct-point.md)、[Closest Points](closest-points.md)、[Sort Numbers](../list/sort-numbers.md)。
