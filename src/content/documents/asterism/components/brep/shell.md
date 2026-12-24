---
title: "Shell"
description: "移除指定面並建立具有壁厚的抽殼幾何。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 240
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "待抽殼的原生 Surface 或 BRep，通常使用實體。"
  - name: "Face Indices"
    type: "Number List"
    description: "要移除並作為開口的來源面索引清單，從 0 開始。"
  - name: "Thickness"
    type: "Number"
    description: "有號壁厚，負值向內偏移，正值向外偏移，使用專案長度單位。"
    defaultValue: "-1"
  - name: "Tolerance"
    type: "Number"
    description: "幾何接合容差，使用專案長度單位。"
    defaultValue: "0.001"
  - name: "Join Type"
    type: "Text"
    description: "偏移面交界的接合方式。"
    defaultValue: "Arc"
    options: "Arc / Intersection。接線值依序為 arc / intersection。"
  - name: "Remove Internal Edges"
    type: "Boolean"
    description: "控制是否移除結果中的內部邊。"
    defaultValue: "false"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "移除開口面並形成等壁厚後的幾何。"
  - name: "Topology History"
    type: "Value List"
    description: "來源與結果拓撲的生成、修改及刪除關係。"
---

## 使用方式

例如對 Center Box 選定頂面索引，指定 Thickness = -1 形成向內偏移的開口盒。Join Type 為 Arc 時使用弧形接合，Intersection 以偏移面的交會處接合。可透過 Deconstruct BRep 檢查結果。

## 輸入限制

開口面索引須有效且不重複，至少選一面。Thickness 不可為 0，Tolerance 必須大於 0。壁厚應適合幾何尺寸與局部曲率，無法形成有效偏移面時會失敗。

## 相關 Node

[BRep Topology](brep-topology.md)、[Deconstruct BRep](deconstruct-brep.md)、[Thicken](../surface/thicken.md)。
