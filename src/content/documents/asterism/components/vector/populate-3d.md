---
title: "Populate 3D"
description: "在有效 BRep 實體內建立可重現的分散點。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 230
inputs:
  - name: "Region"
    type: "BRep"
    description: "封閉的 BRep 實體，支援一般實體形狀。"
  - name: "Count"
    type: "Number"
    description: "每個實體區域的新增點數。"
    defaultValue: "10"
  - name: "Seed"
    type: "Number"
    description: "控制取樣結果的整數種子。"
    defaultValue: "1"
  - name: "Existing Points"
    type: "Point List"
    description: "選用的既有點清單，新點分布會考量這些點的位置。"
    defaultValue: "[]"
outputs:
  - name: "Population"
    type: "Point List"
    description: "位於實際實體內的新增點清單。"
---

## 使用方式

例如將 Sphere、Center Box 或 Solid Difference 的結果接入 Region，依實際實體範圍產生點。固定 Seed 可重現結果。接入 Existing Points 可引導新點分散。可將 Population 與相同 Region 接入 Voronoi 3D。

## 輸入限制

Region 須為有效封閉 BRep。Count 為非負整數，0 輸出空清單。未提供既有點時每區域最多可新增 2,048 點，若取樣或計算超過上限則需縮減 Count 或 Existing Points。

## 相關 Node

[Populate 2D](populate-2d.md)、[Voronoi 3D](voronoi-3d.md)、[Point In BRep](../brep/point-in-brep.md)。
