---
title: "Fitness Landscape"
description: "將 XY 參數樣本與各自的適應值轉為高程 Mesh。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 160
inputs:
  - name: "XY samples"
    type: "Value List"
    description: "XY samples 的資料清單。"
  - name: "Fitness"
    type: "Value List"
    description: "Fitness 的資料清單。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

將每組 XY samples 及其 Fitness 接入。元件以樣本 X/Y 為平面位置、適應值作為 Z 高度進行 Delaunay 網格化，供觀察參數空間的高低變化。

## 輸入限制

Fitness 個數須與樣本數相同，資料需足以形成有效剖分。
