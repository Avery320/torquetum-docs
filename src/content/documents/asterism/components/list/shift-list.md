---
title: "Shift List"
description: "以整數位置偏移移動清單，可選擇保留首尾循環。"
groupId: list
group: List
groupOrder: 80
category: "Edit"
order: 440
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Shift"
    type: "Number"
    description: "有符號位移量，正數向左，負數向右。"
    defaultValue: "1"
  - name: "Wrap"
    type: "Boolean"
    description: "將移出端點的資料由另一端接回。"
    defaultValue: "true"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

List=[A,B,C,D]、Shift=1 時，Wrap 開啟得到 [B,C,D,A]，關閉得到 [B,C,D]。負數向右偏移，未循環時會移除末端項目。
