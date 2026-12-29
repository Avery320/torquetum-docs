---
title: "Set Intersection"
description: "取得集合 A 與 B 的共同成員。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 700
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

A=[1,2,3]、B=[2,3,4] 時，得到 [2,3]，按 A 的順序輸出不重複的成員。
