---
title: "Similarity"
description: "依兩數的相對容差判斷是否近似，並回傳絕對差。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 160
inputs:
  - name: "A"
    type: "Number"
    description: "第一個比較值。"
    defaultValue: "0"
  - name: "B"
    type: "Number"
    description: "第二個比較值。"
    defaultValue: "0"
  - name: "Threshold"
    type: "Number"
    description: "0 至 1 的比例。0.01 表示 1%。"
    defaultValue: "0.01"
outputs:
  - name: "Similarity"
    type: "Boolean"
    description: "絕對差不大於較大絕對值乘以 Threshold 時為 True。"
  - name: "Difference"
    type: "Number"
    description: "A 與 B 的絕對差。"
---

例如 `100` 和 `99` 的絕對差是 `1`，Threshold 為 `0.01` 時判定為相近。
