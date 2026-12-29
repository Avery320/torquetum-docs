---
title: "Mesh Colors"
description: "依頂點次序將色彩清單套用至 Mesh。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 430
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Colors"
    type: "Color List"
    description: "依原始索引排列的色彩。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

將 Mesh 與 Colors 接入。色彩數少於頂點數時依序循環套用，輸出具有頂點色彩的 Mesh，可接 Preview 或 Bake。

## 輸入限制

至少一筆有效色彩。
