---
title: "Closest Point"
description: "從 Point List 中找出最接近參考 Point 的既有點。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 60
inputs:
  - name: "Points"
    type: "Point List"
    description: "用於搜尋的非空點清單；各分支分開搜尋。"
  - name: "Point"
    type: "Point"
    description: "搜尋的參考位置；未連線時使用原點。"
    defaultValue: "(0, 0, 0)"
outputs:
  - name: "Point"
    type: "Point"
    description: "清單中距離參考位置最近的點。"
---

## 使用方式

將候選點清單接到 Points，將查詢點接到 Point。多個查詢點可共用同一分支的候選清單，依查詢順序輸出結果。

若有多個候選點等距，取清單中較前面的項目。此節點支援 Preview 與 Bake。

## 輸入限制

Points 至少要有一項。接入 Plane 時以其原點比較，搜尋範圍限於清單中的位置。

## 相關 Node

[Closest Point Distance](closest-point-distance.md)、[Closest Point Index](closest-point-index.md)。
