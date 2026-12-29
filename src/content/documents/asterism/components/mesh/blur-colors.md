---
title: "Blur Mesh"
description: "依相鄰網格頂點平滑既有頂點色彩。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 450
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Iterations"
    type: "Number"
    description: "Iterations 的數值，至少 0。"
    defaultValue: "1"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

將含有頂點色彩的 Mesh 接入，Iterations 控制鄰點色彩混合的次數。此操作處理色彩分布，幾何頂點位置維持原狀。
