---
title: "Equality"
description: "判斷兩個數值是否相等。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 150
inputs:
  - name: "A"
    type: "Number"
    description: "第一個比較值。"
    defaultValue: "0"
  - name: "B"
    type: "Number"
    description: "第二個比較值。"
    defaultValue: "0"
outputs:
  - name: "Equal"
    type: "Boolean"
    description: "A 與 B 數值相同時為 True。"
  - name: "Not Equal"
    type: "Boolean"
    description: "A 與 B 相異時為 True。"
---

需要容差時，可接 [Similarity](similarity.md)。
