---
title: "Sign"
description: "回傳有限數值的正負符號，正值為 1、負值為 -1、零為 0。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 100
inputs:
  - name: "Number"
    type: "Number"
    description: "要判斷符號的有限數值。"
    defaultValue: "0"
outputs:
  - name: "Result"
    type: "Number"
    description: "所選運算的有限數值結果。"
---

## 使用方式

使用 JavaScript Math.sign，不取絕對值，也不依容差將小數視為零。例如 0.001 仍回傳 1。

## 相關 Node

[One Number](one-number.md)、[Compare](compare.md)。
