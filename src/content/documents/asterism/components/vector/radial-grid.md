---
title: "Radial Grid"
description: "建立由同心圓、放射線及交點組成的極座標格網。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 310
inputs:
  - name: "Plane"
    type: "Plane"
    description: "環形格網的中心及方向，省略時使用 World XY。"
  - name: "Ring Spacing"
    type: "Number"
    description: "相鄰同心圓的半徑間隔。"
    defaultValue: "1"
  - name: "Rings"
    type: "Number"
    description: "同心圓的數量。"
    defaultValue: "4"
  - name: "Spokes"
    type: "Number"
    description: "均勻分布的放射線數量。"
    defaultValue: "12"
outputs:
  - name: "Rings"
    type: "Curve List"
    description: "由內向外排列的同心圓清單。"
  - name: "Spokes"
    type: "Curve List"
    description: "從平面原點延伸到最外圈的放射線清單。"
  - name: "Cells"
    type: "Curve Tree"
    description: "Cells 的曲線，保留 Data Tree 分支。"
  - name: "Points"
    type: "Point Tree"
    description: "從內至外的圓環分支，每個分支含各放射線的交點。"
---

## 使用方式

Ring Spacing = 1、Rings = 3、Spokes = 8 時會輸出 3 個同心圓、8 條放射線與 24 個格點。Points 不含中心，若後續需要中心點可另外使用平面的原點。

Cells 以各環帶的分支輸出由半徑和輻射線形成的封閉區域，Points 為對應的格點。

## 輸入限制

Ring Spacing 必須大於 0，Rings 與 Spokes 必須為正整數，其乘積不可超過 65,536。

## 相關 Node

[Square Grid](square-grid.md)、[Point Polar](../point/point-polar.md)、[Deconstruct Plane](../plane/deconstruct-plane.md)。
