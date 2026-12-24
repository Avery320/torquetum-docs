---
title: "Cull Duplicate Points"
description: "依距離容差移除整份 Point List 中的重複點，保留先出現的項目。"
groupId: point
group: Point
groupOrder: 40
category: "Clean"
order: 140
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
---

## 使用方式

在串接多筆幾何端點後使用此元件，可清除分散在清單任何位置的重複點。每個候選點與已保留的點比較，距離小於或等於 Tolerance 時略過候選點。

## 輸入限制

Tolerance 必須為非負數。若只需清除路徑中相鄰的重複點，可使用 Remove Consecutive Point Duplicates。

## 相關 Node

[Remove Consecutive Point Duplicates](remove-consecutive-point-duplicates.md)、[Sort Points](sort-points.md)、[Remove Duplicates](../list/remove-duplicates.md)。
