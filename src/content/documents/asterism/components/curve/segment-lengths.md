---
title: "Segment Lengths"
description: "依曲線邊的順序量測各段長度並找出最長與最短的參數區間。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 420
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
outputs:
  - name: "Lengths"
    type: "Number List"
    description: "各段長度，使用 Project 長度單位。"
  - name: "Shortest Domain"
    type: "Interval"
    description: "Shortest Domain 的數值區間。"
  - name: "Longest Domain"
    type: "Interval"
    description: "Longest Domain 的數值區間。"
---

## 使用方式

接入原生 Curve，Lengths 回傳各邊長度；Shortest Domain 與 Longest Domain 可用於定位相應曲線段。

## 輸入限制

曲線須至少含有一條有效邊。
