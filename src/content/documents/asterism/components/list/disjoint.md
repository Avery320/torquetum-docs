---
title: "Disjoint"
description: "判斷兩組集合是否完全沒有共同成員。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 640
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
    description: "兩集合沒有共同成員時為 true。"
---

## 使用方式

A=[1,2]、B=[3,4] 得 true；若兩集合具有相等成員則為 false。重複項目不影響判斷。
