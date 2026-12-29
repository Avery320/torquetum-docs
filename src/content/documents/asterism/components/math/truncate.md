---
title: "Truncate"
description: "從數值分布的兩端各移除指定比例的樣本。"
groupId: math
group: Math
groupOrder: 60
category: "Util"
order: 460
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Fraction per end"
    type: "Number"
    description: "Fraction per end 的數值。"
    defaultValue: "0.1"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Indices"
    type: "Value List"
    description: "零起算的索引清單。"
---

## 使用方式

Fraction per end 例如 0.1，會依數值排序各移除最多 10% 的最低與最高項目，實際回傳仍按來源次序排列。Indices 提供保留項目的原始索引。

## 輸入限制

Fraction 介於 0 與 0.5，清單項目須為有限數值。
