---
title: "Two Numbers"
description: "對 First、Second 套用選定的二元數學運算。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 10
inputs:
  - name: "First"
    type: "Number"
    description: "第一個有限數值。"
    defaultValue: "1"
  - name: "Second"
    type: "Number"
    description: "第二個有限數值。"
    defaultValue: "1"
outputs:
  - name: "Result"
    type: "Number"
    description: "所選運算的有限數值結果。"
controls:
  - name: "Operation"
    type: "Select"
    description: "選擇算術操作。"
    defaultValue: "add"
    options: "Add / Subtract / Multiply / Divide / Power / Modulus。接線值依序為 add / subtract / multiply / divide / power / modulus。"
---

## 使用方式

Subtract 為 First − Second，Divide 為 First ÷ Second，Power 為 First 的 Second 次方，Modulus 使用 JavaScript 的餘數運算。輸入清單依分支逐項配對，較短清單重複最後一項。

## 輸入限制

輸入與結果都需有限。除以零、無效冪次或溢位造成 Infinity／NaN 時回報錯誤。餘數不保證非負，例如 -5 % 3 為 -2。

## 相關 Node

[One Number](one-number.md)、[Lerp](lerp.md)、[Compare](compare.md)。
