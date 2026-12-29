---
title: "Cartesian Product"
description: "建立兩個集合所有不重複成員的笛卡兒配對。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 610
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
    description: "依 A、B 成員順序排列的兩元素配對資料。"
---

## 使用方式

A=[1,2]、B=[X,Y] 時，得到 [1,X]、[1,Y]、[2,X]、[2,Y] 四組配對。每組保留兩個原始資料項，兩個輸入先依資料值去除重複。

## 輸入限制

兩集合的成員數乘積必須在資料生成上限內。
