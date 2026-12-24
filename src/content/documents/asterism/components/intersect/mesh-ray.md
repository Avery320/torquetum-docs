---
title: "Mesh | Ray"
description: "取得從指定點沿方向射出的射線與三角網格的所有交點。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 160
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "待查詢三角網格。"
  - name: "Point"
    type: "Point"
    description: "射線原點，省略時使用世界原點。"
  - name: "Direction"
    type: "Vector"
    description: "射線的正向方向向量。"
    defaultValue: "[0, 0, 1]"
outputs:
  - name: "Points"
    type: "Point List"
    description: "沿射線距離由近至遠排列的交點清單。"
  - name: "Face Indices"
    type: "Number List"
    description: "各交點所在三角面的原始零起始面索引。"
  - name: "Distances"
    type: "Number List"
    description: "各交點至射線原點的距離，使用專案長度單位。"
---

## 使用方式

將原點及方向接入，使用排序後清單的第一項可取得最近的射線命中點。相鄰三角面在容差內的重合命中會合併。可用 Face Indices 配合 Mesh Topology 查詢命中的面。

## 輸入限制

Direction 須為非零向量。射線只沿正向延伸，未命中時輸出空清單。

## 相關 Node

[Mesh Closest Point](../mesh/mesh-closest-point.md)、[Mesh Topology](../mesh/mesh-topology.md)、[Mesh | Mesh](mesh-mesh.md)。
