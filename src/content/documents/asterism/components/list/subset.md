---
title: "Subset"
description: "判斷集合 A 的全部成員是否亦存在於集合 B。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 720
inputs:
  - name: "A"
    type: "Value List"
    description: "第一組運算資料清單。"
  - name: "B"
    type: "Value List"
    description: "第二組運算資料清單。"
outputs:
  - name: "Result"
    type: "Boolean"
    description: "A 全部成員皆存在於 B 時為 true。"
---

## 使用方式

A=[1,3]、B=[1,2,3] 時為 true。成員順序及重複數量不影響判斷。
