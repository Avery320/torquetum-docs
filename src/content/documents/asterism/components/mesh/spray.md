---
title: "Mesh Spray"
description: "依空間取樣點與距離權重混合 Mesh 頂點色彩。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 440
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Colors"
    type: "Color List"
    description: "依原始索引排列的色彩。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

接入 Mesh、噴塗種子 Points 和 Colors；每個頂點的色彩依其與各種子點距離的平方反比混合，與種子重合時使用重合種子的色彩。可從少量控制點建立平滑色彩分布。

## 輸入限制

至少一個種子點與一筆色彩，色彩依種子的索引循環使用。
