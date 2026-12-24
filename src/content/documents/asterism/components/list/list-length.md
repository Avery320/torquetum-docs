---
title: "List Length"
description: "回傳各分支清單的項目數，不遞迴計算群組成員或整棵 Tree。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 190
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
outputs:
  - name: "Length"
    type: "Number"
    description: "每次 List 求值的項目數，空清單為 0。"
---

## 使用方式

每個 Point、Curve 或 Geometry Group 都各算一項。多分支分別得到各自長度；需要整體項目總數時，先 Flatten 再接入。

此節點只輸出數值，不提供幾何 Preview 或 Bake。

## 相關 Node

[Flatten](flatten.md)、[List Item](list-item.md)、[Branch](branch.md)。
