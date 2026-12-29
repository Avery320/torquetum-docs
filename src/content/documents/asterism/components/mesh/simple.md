---
title: "Simple Mesh"
description: "以低密度離散近似原生形體，並保留簡單四邊面。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Convert"
order: 120
inputs:
  - name: "Geometry"
    type: "Surface or BRep"
    description: "參與運算的幾何。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

將 Surface 或 BRep 接入。元件採較粗的離散設定，對符合條件的四邊面保留邏輯四邊形，其餘曲面以粗略網格表達。適合快速預覽及拓撲概覽。
