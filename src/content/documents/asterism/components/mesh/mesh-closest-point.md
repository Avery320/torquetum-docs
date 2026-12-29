---
title: "Mesh Closest Point"
description: "查詢 Mesh 最近點、邏輯面索引、面內三角索引與重心權重。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 270
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "目標 Mesh，可包含邏輯四邊面。"
  - name: "Point"
    type: "Point"
    description: "查詢點，省略時使用世界原點。"
outputs:
  - name: "Point"
    type: "Point"
    description: "網格上的最近點。"
  - name: "Face Index"
    type: "Number"
    description: "邏輯三角或四邊面的索引。"
  - name: "Triangle Within Face"
    type: "Number"
    description: "在命中邏輯面內的三角面索引（0 或 1）。"
  - name: "Barycentric Weights"
    type: "Vector"
    description: "最近點在該三角面三個頂點之間的重心權重。"
  - name: "Distance"
    type: "Number"
    description: "查詢點至最近點的距離，使用專案長度單位。"
---

## 使用方式

接入查詢點後，將 Face Index、Triangle Within Face 與 Barycentric Weights 一起接至 Evaluate Mesh，即可重建最近位置及法線。對四邊面而言，Triangle Within Face 會指明命中的兩個離散三角面之一。

## 輸入限制

Mesh 需含有效可查詢的面。

## 相關 Node

[Evaluate Mesh](evaluate-mesh.md)、[Mesh Topology](mesh-topology.md)。
