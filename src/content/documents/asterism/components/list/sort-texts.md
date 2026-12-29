---
title: "Sort Texts"
description: "依指定語系穩定排序文字，並同步重排可選的關聯資料。"
groupId: list
group: List
groupOrder: 80
category: "Sorting"
order: 530
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
  - name: "Ascending"
    type: "Boolean"
    description: "true 採升冪排序，false 採降冪排序。"
    defaultValue: "true"
  - name: "Locale"
    type: "Text"
    description: "字串依此語系排序。"
    defaultValue: "en"
  - name: "Values"
    type: "Value List"
    description: "可選的同長度關聯清單。"
outputs:
  - name: "List"
    type: "Value List"
    description: "依語系排序後的文字清單。"
  - name: "Values"
    type: "Value List"
    description: "套用相同排列的關聯資料。"
  - name: "Indices"
    type: "Value List"
    description: "各排序後文字的原始索引。"
---

## 使用方式

接入文字 List，Ascending 切換升冪或降冪，Locale 指定比較語系（如 en 或 zh-TW）。若再接入 Values，便以相同的排序索引重排關聯資料。Indices 回傳各項的原始位置。

## 輸入限制

Locale 須為有效語系標記，已接線的 Values 與文字 List 須項目數相同。

## 相關 Node

[Sort Numbers](sort-numbers.md)、[Reverse](reverse.md)、[Panel](../parameter/panel.md)。
