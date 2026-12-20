---
title: "Sort Texts"
description: "將每個分支的文字以 JavaScript 預設字串順序排序，可切換升冪或降冪。"
groupId: list
group: List
groupOrder: 80
category: "Sorting"
order: 250
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
  - name: "Ascending"
    type: "Boolean"
    description: "true 使用預設升冪順序，false 將排序結果反轉。"
    defaultValue: "true"
outputs:
  - name: "List"
    type: "Value List"
    description: "排序後的 Text 清單。"
---

## 使用方式

依 JavaScript 字串碼元順序排序，不使用語系字典或自然數字排序；例如文字 [「10」、「2」] 的升冪不等同數值順序，也區分大小寫。

## 輸入限制

每項必須已是 Text，不自動將 Number 或 Geometry 轉為文字。只輸出結果，不提供來源索引；此節點沒有幾何 Preview 或 Bake。

## 相關 Node

[Sort Numbers](sort-numbers.md)、[Reverse](reverse.md)、[Panel](../parameter/panel.md)。
