---
title: "Duplicate Data"
description: "依固定次數重複各個項目或完整清單。"
groupId: list
group: List
groupOrder: 80
category: "Sequence"
order: 550
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Count"
    type: "Number"
    description: "各項或整份清單的重複次數。"
    defaultValue: "10"
  - name: "Repeat whole list"
    type: "Boolean"
    description: "啟用時以完整清單為重複單位。"
    defaultValue: "false"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

List=[A,B]、Count=2 時，Repeat whole list 關閉得到 [A,A,B,B]，開啟得到 [A,B,A,B]。

## 輸入限制

Count 須為非負整數，結果項目數需在生成上限內。
