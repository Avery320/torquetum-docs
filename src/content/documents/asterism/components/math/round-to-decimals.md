---
title: "Round To Decimals"
description: "以 10 的 Decimal Places 次方縮放後取整，再縮放回數值。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 30
inputs:
  - name: "Number"
    type: "Number"
    description: "要取整的有限數值。"
    defaultValue: "1.123456"
  - name: "Decimal Places"
    type: "Number"
    description: "10 的縮放指數；通常使用整數。"
    defaultValue: "2"
outputs:
  - name: "Result"
    type: "Number"
    description: "所選運算的有限數值結果。"
---

## 使用方式

計算式為 `Math.round(Number × 10^Decimal Places) ÷ 10^Decimal Places`。2 表示到小數第二位，-1 表示到十位；例如 123、-1 得到 120。

輸出仍是 Number，不保留結尾的 0。需要固定格式文字時使用 To Fixed。

## 輸入限制

目前只驗證 Decimal Places 為有限數值，不強制整數，也不限制為 Slider 的 0～15 位；非整數仍按上述公式運算。結果需有限。

取整採 JavaScript Math.round，半值偏向正無限，例如 -1.5 在 Decimal Places 0 時為 -1。

## 相關 Node

[To Fixed](to-fixed.md)、[One Number](one-number.md)。
