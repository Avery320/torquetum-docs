---
title: "Expression Parameter"
description: "驗證純量數學表達式並將其作為可接線的表達式資料輸出。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 150
inputs:
  - name: "Expression"
    type: "Data Tree"
    description: "用於求值的算式，保留 Data Tree 分支。"
    defaultValue: "x+1"
outputs:
  - name: "Expression"
    type: "Value"
    description: "包含已驗證算式文字的表達式資料。"
---

## 使用方式

在 Expression 欄填入例如 x+1 的算式，將輸出接至 Math 的 Evaluate，在其 Variables 中定義 x 並接入數值或使用具名 Constant。Expression Parameter 保存算式資料。

## 輸入限制

支援有限純量數值、基本算術、比較及已允許的函式。
