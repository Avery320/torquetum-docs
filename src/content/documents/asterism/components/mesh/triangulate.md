---
title: "Triangulate Mesh"
description: "將邏輯四邊面拆成原有的離散三角面。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 370
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
  - name: "Split Quads"
    type: "Number"
    description: "Split Quads 的數值。"
---

## 使用方式

將含有四邊面的 Mesh 接入，元件移除邏輯四邊面配對，保留底層頂點與各三角面。Split Quads 回傳被拆分的四邊面數量。
