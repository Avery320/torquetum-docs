---
title: "Surface Dimensions"
description: "估計曲面 U、V 方向的實際尺寸。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 380
inputs:
  - name: "Surface"
    type: "Surface"
    description: "曲面。"
outputs:
  - name: "U Length"
    type: "Number"
    description: "U Length 的數值，使用 Project 長度單位。"
  - name: "V Length"
    type: "Number"
    description: "V Length 的數值，使用 Project 長度單位。"
---

## 使用方式

接入 Surface，取得參數範圍內兩個方向的實際長度。可搭配 U/V 分段數用於配置曲面網格，輸出依 Project 長度單位。
