---
title: "Member Index"
description: "找出指定成員在清單中的全部相同位置。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 670
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Item"
    type: "Value"
    description: "一個資料項目。"
outputs:
  - name: "Indices"
    type: "Value List"
    description: "全部相符項目的零起算原始索引。"
  - name: "Count"
    type: "Number"
    description: "相符項目的個數。"
---

## 使用方式

List=[A,B,A] 且 Item=A，得到 Indices=[0,2]、Count=2。比對使用資料值及結構相等關係。
