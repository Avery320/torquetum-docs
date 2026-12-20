---
title: "Pi"
description: "將 Factor 乘以數學常數 π。"
groupId: math
group: Math
groupOrder: 60
category: "Util"
order: 310
inputs:
  - name: "Factor"
    type: "Number"
    description: "有限倍率，可為負數或零。"
    defaultValue: "1"
outputs:
  - name: "Result"
    type: "Number"
    description: "Factor 與 π 的乘積。"
---

## 使用方式

Factor 為 `1` 時輸出 π，`0.5` 時輸出 π／2。結果可直接接到以弧度求值的三角函數。

## 相關 Node

[Sine](sine.md)、[Degrees](degrees.md)、[Two Numbers](two-numbers.md)。
