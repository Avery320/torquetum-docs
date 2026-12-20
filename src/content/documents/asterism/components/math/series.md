---
title: "Series"
description: "從 Start 起依 Step 逐項增加或減少，輸出指定數量的數值。"
groupId: math
group: Math
groupOrder: 60
category: "Generate"
order: 190
inputs:
  - name: "Start"
    type: "Number"
    description: "數列第一項的有限數值。"
    defaultValue: "0"
  - name: "Step"
    type: "Number"
    description: "相鄰項目差值，可為正、負或零。"
    defaultValue: "1"
  - name: "Count"
    type: "Number"
    description: "項目數，須為 0 至 1,000,000 的整數。"
    defaultValue: "10"
outputs:
  - name: "Numbers"
    type: "Number List"
    description: "由 Start 起、共 Count 項的有限數值清單。"
---

## 使用方式

Start 4、Step -2、Count 4 會得到 `[4, 2, 0, -2]`。Step 為 0 時，各項都等於 Start。Count 為 0 時輸出空清單。

## 相關 Node

[Range](range.md)、[Repeat Data](../list/repeat-data.md)、[Random Numbers](random-numbers.md)。
