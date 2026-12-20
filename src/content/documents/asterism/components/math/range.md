---
title: "Range"
description: "將 Domain 分成等長區段，輸出包含兩端的數值清單。"
groupId: math
group: Math
groupOrder: 60
category: "Generate"
order: 180
inputs:
  - name: "Domain"
    type: "Interval"
    description: "順序決定數列方向的兩個有限端點，可由 Construct Domain 提供。"
    defaultValue: "[0, 1]"
  - name: "Steps"
    type: "Number"
    description: "區段數，須為 1 至 999,999 的整數。"
    defaultValue: "10"
outputs:
  - name: "Numbers"
    type: "Number List"
    description: "由起點到終點等距排列的 Steps + 1 個數值。"
---

## 使用方式

Domain `[2, 8]` 搭配 Steps 3，輸出 `[2, 4, 6, 8]`。Steps 設定的是等分數，所以 3 等分得到 4 個值。

## 相關 Node

[Construct Domain](../parameter/construct-domain.md)、[Series](series.md)、[Lerp](lerp.md)。
