---
title: "Deconstruct Domain"
description: "依原始順序讀取數值區間的 Start 與 End。"
groupId: math
group: Math
groupOrder: 60
category: "Domain"
order: 200
inputs:
  - name: "Domain"
    type: "Interval"
    description: "要拆解的有限區間。"
    defaultValue: "[0, 1]"
outputs:
  - name: "Start"
    type: "Number"
    description: "原始起點。"
  - name: "End"
    type: "Number"
    description: "原始終點。"
---

接入 `[8, 2]` 時，Start 為 `8`，End 為 `2`。可接 [Construct Domain](../parameter/construct-domain.md) 或 [Bounds](bounds.md)。
