---
title: "Split List"
description: "在指定的索引邊界將一個清單拆為前後兩段。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 340
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Index"
    type: "Number"
    description: "切割邊界索引，超過有效邊界時取至最接近的端點。"
    defaultValue: "0"
outputs:
  - name: "A"
    type: "Value List"
    description: "位於邊界之前的項目。"
  - name: "B"
    type: "Value List"
    description: "自邊界起的其餘項目。"
---

## 使用方式

List=[A,B,C,D]、Index=2 時，A=[A,B]，B=[C,D]。Index=0 時 A 為空，等於清單長度時 B 為空。
