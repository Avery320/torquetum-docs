---
title: "Replace Items"
description: "在原始索引位置替換清單中的項目。"
groupId: list
group: List
groupOrder: 80
category: "Edit"
order: 420
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Items"
    type: "Value List"
    description: "欲寫入的單一替換值或逐索引對應的資料。"
  - name: "Indices"
    type: "Value List"
    description: "各替換位置的原始索引。"
  - name: "Wrap"
    type: "Boolean"
    description: "允許循環索引。"
    defaultValue: "false"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

List、Items 與 Indices 接入後，可用單一替換值套用至多個索引，或逐一提供與索引數量相同的值。重複索引以最後一次替換為準。

## 輸入限制

Indices 須為整數，Wrap 關閉時略過超界索引，開啟時按來源清單長度循環。
