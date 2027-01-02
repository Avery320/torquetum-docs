---
title: "Smooth Numbers"
description: "依每次節點求值的前一結果平滑數值變化。"
groupId: math
group: Math
groupOrder: 60
category: "Util"
order: 450
inputs:
  - name: "Value"
    type: "Number"
    description: "資料值。"
    defaultValue: "0"
  - name: "Strength"
    type: "Number"
    description: "作用強度，範圍 0 至 1。"
    defaultValue: "0.5"
outputs:
  - name: "Result"
    type: "Number"
    description: "運算結果。"
---

## 使用方式

將會變動的 Value 接入。Strength 越接近 1，越保留上次平滑值，0 直接輸出目前值。各分支與項目獨立保存前次值，適用於降低逐次資料變動。取消求值時保留上一輪已完成的平滑狀態。

## 輸入限制

Strength 介於 0 與 1，平滑狀態於節點釋放時清除。
