---
title: "Fibonacci"
description: "從兩個初始值建立指定長度的費波那契序列。"
groupId: list
group: List
groupOrder: 80
category: "Sequence"
order: 560
inputs:
  - name: "Count"
    type: "Number"
    description: "項目數量，至少 0。"
    defaultValue: "10"
  - name: "First"
    type: "Number"
    description: "序列第一項。"
    defaultValue: "0"
  - name: "Second"
    type: "Number"
    description: "序列第二項。"
    defaultValue: "1"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

First=0、Second=1、Count=6 時得到 [0,1,1,2,3,5]。可調整初始值建立相同遞推關係的其他序列。

## 輸入限制

First 與 Second 須為有限數值，Count 為非負整數。
