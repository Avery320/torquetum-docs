---
title: "Constant"
description: "定義本節點文件中可由表達式引用的具名數值常數。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Create"
order: 70
outputs:
  - name: "Value"
    type: "Number"
    description: "求值後的資料值。"
controls:
  - name: "Name"
    type: "Text"
    description: "識別名稱。"
    defaultValue: "k"
  - name: "Value"
    type: "Number"
    description: "資料值。"
    defaultValue: "1"
---

## 使用方式

在 Name 輸入識別名稱，在 Value 設定有限數值。Math 的 Expression 或 Evaluate 可直接以該名稱引用常數，也可接線使用 Value。常數可以在 Cluster 內供文件的表達式解析。

## 輸入限制

名稱使用有效變數識別字且應唯一，Value 須為有限數值。啟用的 Constant 共同提供名稱索引，不同的 Constant 宣告使用相同名稱時，引用該名稱的算式會回報錯誤。複製同一 Cluster 定義時，其內部 Constant 仍代表同一份宣告。
