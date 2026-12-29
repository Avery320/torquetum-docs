---
title: "Split BRep"
description: "以 Surface 或 BRep 分割目標，傳回目標分割後的各部分。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 280
inputs:
  - name: "Target"
    type: "Surface or BRep"
    description: "待分割的曲面或 BRep。"
  - name: "Cutters"
    type: "Surface or BRep List"
    description: "同一分支至少提供一個 Surface 或 BRep，全部共同參與切割。"
outputs:
  - name: "Results"
    type: "Geometry List"
    description: "只含目標的分割結果，單面為 Surface，外殼與實體為 BRep。"
---

## 使用方式

例如把 Center Box 接到 Target，將穿過中心的 Plane Surface 接到 Cutters，即可取得盒子的兩個實體。若要查其中一塊的邊線，可將 Results 接到 BRep Edges。

## 輸入限制

Plane 請先用 Plane Surface 建立足以覆蓋切割範圍的面。切割使用預設容差。修改來源幾何有可能改變結果順序及各塊的位置索引。

## 相關 Node

[Plane Surface](../surface/plane-surface.md)、[BRep Edges](../brep/brep-edges.md)、[Surface Slice](brep-slice.md)。
