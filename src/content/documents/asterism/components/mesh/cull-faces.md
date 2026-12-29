---
title: "Cull Faces"
description: "以重複布林圖樣刪除 Mesh 邏輯面。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 410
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

Cull Pattern 中 true 表示刪除當前邏輯面，false 表示保留；清單較短時從頭循環使用。Compact Vertices 可移除未使用的頂點。
