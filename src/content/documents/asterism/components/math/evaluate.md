---
title: "Evaluate"
description: "接收表達式資料及具名變數，計算純量數學結果。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 170
inputs:
  - name: "Expression"
    type: "Value"
    description: "用於求值的算式。"
  - name: "a, b, …"
    type: "Value"
    description: "依 Variables 設定動態建立的具名純量輸入。"
outputs:
  - name: "Result"
    type: "Number"
    description: "運算結果。"
controls:
  - name: "Variables"
    type: "Text"
    description: "逗號或空白分隔的變數名稱。"
    defaultValue: "a,b"
---

## 使用方式

將 Expression Parameter 或 Predicate 的輸出接入 Expression，在 Variables 中指定變數名稱（例如 x,y），節點依名稱建立對應輸入。每筆算式與變數依 Data Tree 規則配對。變數優先使用對應的接線資料，未取得數值時可引用同文件內啟用的同名 Constant。

## 輸入限制

變數名稱須唯一且為有效識別字，算式結果須為有限數值或布林（轉為 0 或 1）。不接受任意程式碼及物件成員存取。
