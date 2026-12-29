---
title: "Insert Items"
description: "在原清單的索引邊界插入資料，支援循環索引。"
groupId: list
group: List
groupOrder: 80
category: "Add"
order: 450
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
  - name: "Items"
    type: "Value List"
    description: "要插入的項目，保留原資料型別。"
  - name: "Indexes"
    type: "Value List"
    description: "依原清單位置指定的插入邊界索引。"
  - name: "Wrap"
    type: "Boolean"
    description: "允許在原清單的插入邊界循環索引。"
    defaultValue: "false"
outputs:
  - name: "List"
    type: "Value List"
    description: "操作後的項目清單，保留項目的原有資料型別。"
---

## 使用方式

一個 Item 可插入多個位置；多個 Items 與一個 Index 時將全部項目依序插入；Items 與 Indexes 同數量則逐一配對，索引須非遞減排列。Index 等於原清單長度時插入末端。

## 輸入限制

Indexes 須為整數。未啟用 Wrap 時使用非負索引，超出可插入位置的索引會略過；Wrap 開啟時可用包含末端邊界的有效範圍循環取位。

## 相關 Node

[Cull Index](remove-items.md)、[Merge](merge.md)、[Geometry 參數](../parameter/geometry.md)。
