---
title: "Sort List"
description: "依 Keys 穩定排序，並同步重排各組關聯資料。"
groupId: list
group: List
groupOrder: 80
category: "Sorting"
order: 520
inputs:
  - name: "Keys"
    type: "Value List"
    description: "用來決定排序的鍵清單。"
  - name: "Values 0…"
    type: "Value List"
    description: "可增加的關聯資料輸入，各組跟隨鍵清單排序。"
outputs:
  - name: "Keys"
    type: "Value List"
    description: "排序後的鍵清單。"
  - name: "Indices"
    type: "Value List"
    description: "排序後各項的原始索引。"
  - name: "Values 0…"
    type: "Value List"
    description: "與已接線的 Values 對應的排序後資料。"
---

## 使用方式

輸入 Keys，再依需要接入 Values 0、Values 1 等。數值鍵以數值排序，其他鍵轉為文字比較；相等的鍵保持原順序。Keys 和所有 Values 使用同一排序結果，Indices 可查閱原始位置。

## 輸入限制

每組已接線的 Values 與 Keys 必須項目數相同。
