---
title: "Symmetric Difference"
description: "取得兩個集合各自獨有的成員。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 730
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

A=[1,2]、B=[2,3] 時，輸出 [1,3]。依 A 獨有成員及 B 獨有成員的原始順序排列，排除共同成員並去重。
