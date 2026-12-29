---
title: "Set Majority"
description: "取得三個集合中至少存在於兩個集合的成員。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 710
inputs:
  - name: "A"
    type: "Value List"
    description: "第一組運算資料清單。"
  - name: "B"
    type: "Value List"
    description: "第二組運算資料清單。"
  - name: "C"
    type: "Value List"
    description: "第三組運算資料清單。"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

A=[1,2]、B=[2,3]、C=[1,4]，輸出 [1,2]。每個集合先按成員值去重，因此同一集合內重複多次不會增加命中數。
