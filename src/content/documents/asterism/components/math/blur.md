---
title: "Blur Numbers"
description: "依強度及迭代次數平滑數值清單的相鄰樣本。"
groupId: math
group: Math
groupOrder: 60
category: "Util"
order: 380
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Strength"
    type: "Number"
    description: "作用強度，範圍 0 至 1。"
    defaultValue: "0.5"
  - name: "Iterations"
    type: "Number"
    description: "Iterations 的數值。"
    defaultValue: "1"
  - name: "Wrap"
    type: "Boolean"
    description: "是否將超出範圍的索引循環映射。"
    defaultValue: "false"
  - name: "Fix endpoints"
    type: "Boolean"
    description: "Fix endpoints 的布林值。"
    defaultValue: "true"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

Strength 控制每次向左右鄰點平均值靠近的比例，Iterations 指定次數。Wrap 開啟時首尾相鄰，未開啟時可藉 Fix endpoints 保留兩端。

## 輸入限制

List 中須為有限數值，Strength 介於 0 至 1，Iterations 為非負整數。
