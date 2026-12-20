---
title: "Compare"
description: "以選定的 JavaScript 比較運算子比較 A、B，輸出 Boolean。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 20
inputs:
  - name: "A"
    type: "Value"
    description: "第一個比較值，未連線時沒有提供值。"
  - name: "B"
    type: "Value"
    description: "第二個比較值，未連線時沒有提供值。"
outputs:
  - name: "Boolean"
    type: "Boolean"
    description: "比較成立為 true，否則 false。"
controls:
  - name: "Operator"
    type: "Select"
    description: "選擇大小或等值比較。"
    defaultValue: "<"
    options: "< / <= / > / >= / === / !== / == / !="
---

## 使用方式

數值可使用大小比較；文字也依 JavaScript 規則比較。`===`／`!==` 比較型別與值，`==`／`!=` 可能進行型別轉換，例如數字 1 與文字「1」的結果會不同。

結果可接 Value Gate。比較按分支逐項配對，不是比較整份 List 是否相等。

## 輸入限制

不做幾何容差或深層物件內容比較，兩個外觀相同的幾何也不保證等值。未連線值以 undefined 參與原生比較，因此應明確接入兩側資料。

## 相關 Node

[Value Gate](../parameter/value-gate.md)、[Boolean](../parameter/boolean.md)。
