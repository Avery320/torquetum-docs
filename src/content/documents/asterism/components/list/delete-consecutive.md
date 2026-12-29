---
title: "Delete Consecutive"
description: "移除清單中的連續重複成員。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 630
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Wrap"
    type: "Boolean"
    description: "同時將清單首尾視為相鄰位置。"
    defaultValue: "false"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Deleted"
    type: "Number"
    description: "移除的項目數。"
---

## 使用方式

List=[A,A,B,A] 時，Wrap 關閉得到 [A,B,A]，比對首尾的 Wrap 開啟後得到 [A,B]。Deleted 表示移除數量。
