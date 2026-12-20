---
title: "Closest Point Distance"
description: "量測參考 Point 到 Point List 中最近點的直線距離。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 40
inputs:
  - name: "Points"
    type: "Point List"
    description: "用於搜尋的非空點清單；各分支分開處理。"
  - name: "Point"
    type: "Point"
    description: "搜尋的參考位置；未連線時使用原點。"
    defaultValue: "(0, 0, 0)"
outputs:
  - name: "Distance"
    type: "Number"
    description: "參考點與最近候選點的距離，以專案長度單位輸出。"
---

## 使用方式

接入候選點清單與查詢點。多個查詢點會分別搜尋；此節點只輸出距離，需要點的位置或 Index 時使用對應的 Closest Point 節點。

## 輸入限制

候選清單至少要有一項。接入 Plane 時取其原點，查詢位置與候選位置重合時距離為 0。

## 相關 Node

[Closest Point](closest-point.md)、[Closest Point Index](closest-point-index.md)、[Point Distance](point-distance.md)。
