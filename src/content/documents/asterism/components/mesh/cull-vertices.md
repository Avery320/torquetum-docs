---
title: "Cull Vertices"
description: "以重複布林圖樣刪除頂點及相連的網格面。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 420
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Cull Pattern"
    type: "Boolean List"
    description: "Cull Pattern 的布林值清單。"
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

每個 true 項目指定要移除的頂點，其相連面亦被移除；圖樣短於 Mesh 頂點數時循環使用。可搭配頂點數值條件產生布林遮罩。
