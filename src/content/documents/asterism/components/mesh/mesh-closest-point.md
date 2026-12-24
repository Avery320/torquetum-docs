---
title: "Mesh Closest Point"
description: "尋找三角網格上距離指定點最近的位置及其三角面座標。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 160
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "目標三角網格。"
  - name: "Point"
    type: "Point"
    description: "查詢點，省略時使用世界原點。"
outputs:
  - name: "Point"
    type: "Point"
    description: "網格上的最近點。"
  - name: "Face Index"
    type: "Number"
    description: "最近點所在三角面的原始索引，從 0 開始。"
  - name: "Barycentric Weights"
    type: "Vector"
    description: "最近點在該三角面三個頂點之間的重心權重。"
  - name: "Distance"
    type: "Number"
    description: "查詢點至最近點的距離，使用專案長度單位。"
---

## 使用方式

輸入查詢點後，可將 Face Index 與 Barycentric Weights 接入 Evaluate Mesh 在同一三角面重建該點及法向。最近位置可落在面內、邊上或頂點上。

## 輸入限制

Mesh 需包含可供查詢的三角面。

## 相關 Node

[Evaluate Mesh](evaluate-mesh.md)、[Mesh Topology](mesh-topology.md)。
