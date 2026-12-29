---
title: "Weave"
description: "按循環圖樣依序從多個清單取出下一個尚未消耗的項目。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 380
inputs:
  - name: "Pattern"
    type: "Value List"
    description: "決定每輪取值順序的來源插槽索引。"
  - name: "Stream 0…"
    type: "Value List"
    description: "供交錯讀取的來源清單。"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

例如 Stream 0=[A,B]、Stream 1=[C,D]、Pattern=[0,1] 得 [A,C,B,D]。已取完的清單會跳過，直到圖樣中沒有可再取出的項目。

## 輸入限制

Pattern 為非空的零起算插槽索引序列。
