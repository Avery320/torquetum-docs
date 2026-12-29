---
title: "Delete Vertices"
description: "依零起算的網格頂點索引刪除頂點與其相連面。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 400
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Indices"
    type: "Number List"
    description: "零起算的索引清單。"
  - name: "Compact Vertices"
    type: "Boolean"
    description: "Compact Vertices 的布林值。"
    defaultValue: "true"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

指定頂點索引，涉及該頂點的邏輯面將一併移除。Compact Vertices 控制其餘未使用頂點的整理。

## 輸入限制

需使用 Mesh 頂點資料對應的索引。
