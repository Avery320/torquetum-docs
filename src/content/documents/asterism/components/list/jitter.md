---
title: "Jitter"
description: "依指定隨機種子及強度調整清單項目順序。"
groupId: list
group: List
groupOrder: 80
category: "Sequence"
order: 570
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Seed"
    type: "Number"
    description: "隨機序列的固定種子。"
    defaultValue: "1"
  - name: "Strength"
    type: "Number"
    description: "作用強度。"
    defaultValue: "1"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Indices"
    type: "Value List"
    description: "重排後每個項目的來源索引。"
---

## 使用方式

Strength=0 保留原順序，越接近 1 重排幅度越大。相同清單長度、Seed 與 Strength 產生相同的排列，Indices 回傳重排後各項原始索引。

## 輸入限制

Strength 介於 0 至 1，Seed 為整數。
