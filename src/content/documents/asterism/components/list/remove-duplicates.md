---
title: "Remove Duplicates"
description: "依 JavaScript indexOf 的相等規則去除重複項目，不做幾何容差比對。"
groupId: list
group: List
groupOrder: 80
category: "Remove"
order: 280
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
outputs:
  - name: "List"
    type: "Value List"
    description: "操作後的項目清單，保留項目的原有資料型別。"
---

## 使用方式

一般數值與文字保留第一次出現的相等項目。物件使用參考身分比較：同一幾何物件重複引用可去重，但兩個座標相同、分別建立的 Point 不保證被視為重複。

這不是 Point 容差去重，也不比較 Curve 或 Mesh 的形狀。項目順序依首次保留的位置維持。

## 輸入限制

按各分支獨立處理，不跨 Tree 分支搜尋。若要整理相鄰點的近似重複，使用 Remove Consecutive Point Duplicates。

此節點沒有獨立的幾何 Preview 或 Bake；輸出若全是幾何，可再接 Geometry 參數來預覽或 Bake。

## 相關 Node

[Remove Consecutive Point Duplicates](../point/remove-consecutive-point-duplicates.md)、[Flatten](flatten.md)、[Geometry 參數](../parameter/geometry.md)。
