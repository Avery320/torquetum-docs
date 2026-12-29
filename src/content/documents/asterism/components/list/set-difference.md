---
title: "Set Difference"
description: "取得集合 A 有而集合 B 沒有的成員。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 690
inputs:
  - name: "A"
    type: "Value List"
    description: "第一組運算資料清單。"
  - name: "B"
    type: "Value List"
    description: "第二組運算資料清單。"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

A=[1,2,3]、B=[2,4] 時，得到 [1,3]。輸出不重複，按 A 的成員順序排列。
