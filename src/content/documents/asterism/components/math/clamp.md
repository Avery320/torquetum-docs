---
title: "Clamp"
description: "以 Math.max(Min, Math.min(Max, Number)) 限制數值。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 60
inputs:
  - name: "Number"
    type: "Number"
    description: "要限制的有限數值。"
    defaultValue: "0.5"
  - name: "Min"
    type: "Number"
    description: "預期的下限。"
    defaultValue: "0"
  - name: "Max"
    type: "Number"
    description: "預期的上限。"
    defaultValue: "1"
outputs:
  - name: "Result"
    type: "Number"
    description: "所選運算的有限數值結果。"
---

## 使用方式

範圍內的數字保留，超出時輸出最近端點；例如 Number 5、Min 0、Max 3，結果為 3。

## 輸入限制

應自行維持 Min ≤ Max。實作不驗證或交換端點，Min 大於 Max 時依公式回傳 Min；兩端相等時回傳該端點。此節點不改變 Data Tree 結構。

## 相關 Node

[Remap](remap.md)、[Ease](ease.md)。
