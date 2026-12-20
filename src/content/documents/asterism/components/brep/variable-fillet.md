---
title: "Variable Fillet"
description: "在邊的不同參數位置指定半徑，建立變半徑圓角。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 240
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要操作的 Surface 或 BRep。索引須對應到此來源的拓樸。"
  - name: "Edge Indices"
    type: "Number List"
    description: "來源 Edge 的零起始索引清單，不可重複。"
  - name: "Radii"
    type: "Number List"
    description: "所有選取邊共用的正值半徑清單，使用專案長度單位。"
    defaultValue: "[1, 2]"
  - name: "Positions"
    type: "Number List"
    description: "各半徑對應的邊上正規化參數位置，範圍 0 至 1。"
    defaultValue: "[0, 1]"
  - name: "Radii by Edge"
    type: "Value List"
    description: "選用。各邊自己的半徑清單，按 Edge Indices 排列。"
    defaultValue: "[]"
  - name: "Positions by Edge"
    type: "Value List"
    description: "選用。各邊自己的參數位置清單，按 Edge Indices 排列。"
    defaultValue: "[]"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "操作完成後的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "原本與結果拓樸間的生成、修改及刪除關係。"
---

## 使用方式

例如以 Radii 為 [1, 2]、Positions 為 [0, 1]，設定邊的起、終端半徑，讓半徑沿邊變化。多條邊可共用這組資料，也可各自連入有序的半徑與位置清單。

## 輸入限制

每條邊的半徑與位置數量須一致，半徑大於 0，位置介於 0、1 且不可重複。各邊個別清單數量須等於所選邊數。

## 相關 Node

[Fillet Edges](fillet-edges.md)、[BRep Topology](brep-topology.md)。
