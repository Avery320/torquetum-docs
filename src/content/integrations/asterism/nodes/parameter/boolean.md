---
title: Boolean
groupId: parameter
group: Parameter
groupOrder: 30
category: Create
order: 20
description: 建立單一 Boolean，使用勾選框切換 true／false，供 Value Gate 或其他布林輸入使用。
outputs:
  - name: Value
    type: Boolean
    description: 勾選時輸出 true，未勾選時輸出 false。
controls:
  - name: Value
    type: Checkbox
    description: 切換輸出的布林值。
    defaultValue: "false"
    options: "true / false"
---

## 使用方式

將 Value 輸出連接到需要 Boolean 的輸入。切換勾選狀態後，接收資料的 Node 會重新計算。

## 範例

將 Boolean 接到 [Value Gate](value-gate.md) 的 Boolean。勾選時傳遞 Value Gate 的 Value，取消勾選時不輸出該資料。
