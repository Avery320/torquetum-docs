---
title: "Random Reduce"
description: "依亂數種子從清單移除指定數量的項目。"
groupId: list
group: List
groupOrder: 80
category: "Sequence"
order: 580
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Seed"
    type: "Number"
    description: "隨機序列的固定種子。"
    defaultValue: "1"
  - name: "Count"
    type: "Number"
    description: "隨機移除的項目數。"
    defaultValue: "10"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Indices"
    type: "Value List"
    description: "保留項目各自的原始索引。"
---

## 使用方式

設定 Count 為要移除的數量，Seed 決定移除位置。其餘項目仍按照原清單順序排列，例如長度 10 移除 3 項得到 7 項。

## 輸入限制

Count 須為非負整數，等於或超過清單長度時輸出空清單。
