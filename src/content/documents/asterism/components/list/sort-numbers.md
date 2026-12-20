---
title: "Sort Numbers"
description: "將每個分支的項目轉為有限數值，再依數值升冪或降冪排序。"
groupId: list
group: List
groupOrder: 80
category: "Sorting"
order: 240
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
  - name: "Ascending"
    type: "Boolean"
    description: "true 升冪，false 降冪。"
    defaultValue: "true"
outputs:
  - name: "List"
    type: "Value List"
    description: "排序後的 Number 清單。"
---

## 使用方式

使用數值差比較，不按文字字典順序。例如 [10, 2, 1] 升冪為 [1, 2, 10]。只輸出排序結果，沒有來源索引或同步排序其他清單的輸出。

## 輸入限制

每項會透過 Number 轉換並驗證有限值，因此可轉數字的文字會變為 Number，不能轉換或得到 Infinity／NaN 時會出錯。Ascending 需為 Boolean。

本節點輸出數字，不提供幾何 Preview 或 Bake，也不會依幾何座標排序。

## 相關 Node

[Sort Texts](sort-texts.md)、[Reverse](reverse.md)、[List Item](list-item.md)。
