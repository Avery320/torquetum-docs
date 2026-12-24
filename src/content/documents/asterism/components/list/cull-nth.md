---
title: "Cull Nth"
description: "各分支從第 1 項開始計數，移除第 N、2N、3N 項等。"
groupId: list
group: List
groupOrder: 80
category: "Remove"
order: 250
inputs:
  - name: "List"
    type: "Value List"
    description: "待篩選的清單，按各分支獨立計數。"
  - name: "N"
    type: "Number"
    description: "移除週期，須為正整數。"
    defaultValue: "2"
outputs:
  - name: "List"
    type: "Value List"
    description: "依原順序輸出保留的項目。"
---

## 使用方式

`[A, B, C, D, E]` 搭配 N 為 2，移除第 2、4 項，輸出 `[A, C, E]`。N 為 1 時，各分支輸出空清單。

## 相關 Node

[Cull Pattern](by-pattern.md)、[Cull Index](remove-items.md)。
