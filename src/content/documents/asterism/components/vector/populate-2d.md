---
title: "Populate 2D"
description: "在實際平面區域內建立可重現的分散點，支援非矩形外框及孔洞。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 220
inputs:
  - name: "Region"
    type: "Curve, Surface or single-face BRep"
    description: "封閉平面曲線、平面 Surface 或可作為平面區域的單面 BRep。"
  - name: "Count"
    type: "Number"
    description: "每個區域要加入的新點數。"
    defaultValue: "10"
  - name: "Seed"
    type: "Number"
    description: "控制取樣結果的整數種子。"
    defaultValue: "1"
  - name: "Existing Points"
    type: "Point List"
    description: "選用的既有點清單，新點的分布會考量這些點的位置。"
    defaultValue: "[]"
outputs:
  - name: "Population"
    type: "Point List"
    description: "位於區域內的新增點清單。"
---

## 使用方式

將 Circle、Square Grid 的 Cells 或具有孔洞的 Boundary Surface 接入 Region，再設定 Count。固定相同輸入與 Seed 可重現分布。Existing Points 可引導新點分散在距離既有點較遠的位置。可將 Population 接入 Voronoi 2D。

## 輸入限制

Region 須為有效平面區域。Count 為非負整數，0 輸出空清單。未提供既有點時每區域最多可新增 2,048 點，加入既有點會提高計算量。無法完成取樣或超過運算上限時需調整 Count 或 Existing Points。

## 相關 Node

[Populate 3D](populate-3d.md)、[Boundary Surface](../surface/boundary-surface.md)、[Voronoi 2D](voronoi-2d.md)。
