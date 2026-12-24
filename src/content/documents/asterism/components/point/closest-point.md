---
title: "Closest Point"
description: "從 Point List 找出距離查詢點最近的項目，並回傳索引與距離。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 100
inputs:
  - name: "Points"
    type: "Point List"
    description: "搜尋的非空候選點清單。各 Data Tree 分支分開配對。"
  - name: "Point"
    type: "Point"
    description: "搜尋的參考位置，未連線時使用原點。"
    defaultValue: "(0, 0, 0)"
outputs:
  - name: "Point"
    type: "Point"
    description: "清單中距離參考位置最近的既有點。"
  - name: "Index"
    type: "Number"
    description: "該點在候選分支中的零起算索引。"
  - name: "Distance"
    type: "Number"
    description: "查詢點到最近點的歐氏距離，使用 Project 長度單位。"
---

## 使用方式

將候選點接到 Points，查詢點接到 Point。Index 可接 List Item 尋找與該點順序一致的其他資料，Distance 可用於比較距離。多個候選點等距時，取清單中較前面的項目。既有專案中的 Closest Point Distance 與 Closest Point Index 仍可求值，新建圖可直接使用這裡的 Distance 與 Index。

## 輸入限制

Points 至少需有一項。接入 Plane 到 Point 時以其原點比較。

## 相關 Node

[Closest Points](closest-points.md)、[Point Distances](point-distances.md)、[List Item](../list/list-item.md)。
