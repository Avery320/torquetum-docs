---
title: "Expression"
description: "在節點內直接撰寫純量算式，依具名變數求值。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 180
inputs:
  - name: "a, b, …"
    type: "Value"
    description: "依 Variables 設定建立的變數端口。"
outputs:
  - name: "Result"
    type: "Number"
    description: "運算結果。"
controls:
  - name: "Variables"
    type: "Text"
    description: "可接線的變數名稱。"
    defaultValue: "a,b"
  - name: "Expression"
    type: "Text"
    description: "用於求值的算式。"
    defaultValue: "a+2*b"
---

## 使用方式

在 Variables 指定變數（例如 a,b），Expression 可輸入 a+2*b。對應輸入接 2 與 3 即得 8。未接線的名稱可引用同文件的 Constant。

## 輸入限制

支援純量算術、比較、乘冪及允許的數學函式。變數須有效且結果有限。
