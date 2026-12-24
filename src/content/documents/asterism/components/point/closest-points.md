---
title: "Closest Points"
description: "依距離由近至遠取得多個最近點、原始索引及距離。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 110
inputs:
  - name: "Points"
    type: "Point List"
    description: "非空候選點清單。"
  - name: "Point"
    type: "Point"
    description: "搜尋位置，未連線時使用原點。"
    defaultValue: "(0, 0, 0)"
  - name: "Count"
    type: "Number"
    description: "欲取得的最近點數，至少為 1 的整數。"
    defaultValue: "3"
outputs:
  - name: "Points"
    type: "Point List"
    description: "依距離遞增排列的點清單。"
  - name: "Indices"
    type: "Number List"
    description: "各點在來源分支的零起算索引，與 Points 對應。"
  - name: "Distances"
    type: "Number List"
    description: "各點至查詢位置的距離，與 Points 對應。"
---

## 使用方式

Count 設為 3 可以取得查詢點周圍最近的三點。利用 Indices 接 List Item 可同步讀取原候選點對應的顏色、尺寸或標籤。等距時保持原候選清單的先後次序。

## 輸入限制

Points 必須非空。若 Count 大於候選點數，輸出全部候選點。

## 相關 Node

[Closest Point](closest-point.md)、[Point Distances](point-distances.md)、[Sort Points](sort-points.md)。
