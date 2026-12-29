---
title: "Cull Duplicate Points"
description: "依距離容差移除整份 Point List 中的重複點，保留先出現的項目。"
groupId: point
group: Point
groupOrder: 40
category: "Clean"
order: 230
inputs:
  - name: "Points"
    type: "Point List"
    description: "待清理的點清單，順序作為保留優先次序。"
  - name: "Tolerance"
    type: "Number"
    description: "兩點被視為重複的最大距離，使用 Project 長度單位。"
    defaultValue: "1e-07"
outputs:
  - name: "Points"
    type: "Point List"
    description: "移除重複點後的清單，保留項目的相對順序。"
  - name: "Source Indices"
    type: "Number List"
    description: "各保留點在原清單中的第一個索引。"
  - name: "Coincident Counts"
    type: "Number List"
    description: "各保留點對應的重合點數量，包含保留下來的點。"
---

## 使用方式

在串接多筆幾何端點後使用此元件，可清除清單任何位置的重複點。每組輸出保留最先出現的點，Source Indices 記錄保留點的原索引，Coincident Counts 記錄該組來源點數。

## 輸入限制

Tolerance 必須為非負數。若只需清除路徑中相鄰的重複點，可使用 Remove Consecutive Point Duplicates。

## 相關 Node

[Remove Consecutive Point Duplicates](remove-consecutive-point-duplicates.md)、[Sort Points](sort-points.md)、[Remove Duplicates](../list/remove-duplicates.md)。
