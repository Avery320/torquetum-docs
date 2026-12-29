---
title: "Predicate"
description: "保存純量條件表達式並檢查目前 x 值是否符合。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 210
inputs:
  - name: "Condition"
    type: "Data Tree"
    description: "Condition 的資料，保留 Data Tree 分支。"
    defaultValue: "x>0"
  - name: "Value"
    type: "Number"
    description: "資料值。"
    defaultValue: "0"
outputs:
  - name: "Predicate"
    type: "Value"
    description: "Predicate 的資料。"
  - name: "Matches"
    type: "Boolean"
    description: "Matches 的布林值。"
---

## 使用方式

在 Condition 輸入例如 x>0，將 Value 設為欲測試的 x。Matches 輸出條件真假，Predicate 輸出已驗證的條件資料，可接至 Evaluate 進行其他資料求值。

## 輸入限制

內建測試變數為 x，表達式須能求得有限數值或布林。
