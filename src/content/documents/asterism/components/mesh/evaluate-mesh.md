---
title: "Evaluate Mesh"
description: "使用三角面索引及重心權重取得網格上的位置與面法向。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 170
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "待取樣的三角網格。"
  - name: "Face Index"
    type: "Number"
    description: "原始三角面索引，從 0 開始。"
    defaultValue: "0"
  - name: "Barycentric Weights"
    type: "Vector"
    description: "相對三個三角面頂點的權重，依頂點順序排列。"
    defaultValue: "[1/3, 1/3, 1/3]"
outputs:
  - name: "Point"
    type: "Point"
    description: "三頂點按權重內插所得的點。"
  - name: "Normal"
    type: "Vector"
    description: "由該三角面幾何及繞序決定的法向。"
---

## 使用方式

使用預設的三個相等權重可取得三角面中心。也可以直接接入 Mesh Closest Point 傳回的 Face Index 及 Barycentric Weights。權重 [1, 0, 0] 對應三角面的第一個頂點。

## 輸入限制

Face Index 必須有效，三個權重均介於 0 與 1 之間且總和為 1。退化三角面的法向可能為零向量。

## 相關 Node

[Mesh Closest Point](mesh-closest-point.md)、[Face Normals](face-normals.md)。
