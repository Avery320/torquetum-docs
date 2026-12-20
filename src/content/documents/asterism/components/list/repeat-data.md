---
title: "Repeat Data"
description: "從頭循環使用每個 List 分支的項目，產生指定長度的清單。"
groupId: list
group: List
groupOrder: 80
category: "Add"
order: 190
inputs:
  - name: "List"
    type: "Value List"
    description: "要循環使用的項目清單。"
  - name: "Length"
    type: "Number"
    description: "輸出項目數，須為 0 至 1,000,000 的整數。"
    defaultValue: "1"
outputs:
  - name: "List"
    type: "Value List"
    description: "按原分支循環或截短後的清單。空來源輸出空清單。"
---

## 使用方式

`[A, B]` 搭配 Length 5 得到 `[A, B, A, B, A]`。Length 1 取第一項，Length 0 產生空清單。

## 相關 Node

[List Length](list-length.md)、[Series](../math/series.md)。
