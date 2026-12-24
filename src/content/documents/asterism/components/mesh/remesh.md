---
title: "Remesh"
description: "使用網格細分、簡化或凸包演算法產生新的三角網格。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 220
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "待處理的三角網格。"
  - name: "Operation"
    type: "Text"
    description: "選擇細分、按長度細分、簡化或凸包。"
    defaultValue: "Refine"
    options: "Refine / Refine by Length / Simplify / Convex Hull。接線值依序為 refine / refine-length / simplify / hull。"
  - name: "Subdivisions"
    type: "Number"
    description: "Refine 模式的細分數量。"
    defaultValue: "2"
  - name: "Length / Tolerance"
    type: "Number"
    description: "Refine by Length 的目標長度或 Simplify 的簡化容差，使用專案長度單位。"
    defaultValue: "0.01"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "所選演算法產生的三角網格。"
---

## 使用方式

- **Refine** 依 Subdivisions 細分三角面。
- **Refine by Length** 依 Length / Tolerance 進行長度導向細分。
- **Simplify** 依容差減少網格複雜度。
- **Convex Hull** 以網格頂點形成三維凸包。

可利用 Mesh Topology 檢查結果的面數及拓撲狀態。

## 輸入限制

Subdivisions 必須為正整數，Length / Tolerance 必須大於 0。細分與簡化需要有效的封閉實體網格。凸包依頂點分布形成，需有足以建立三維實體的點。

## 相關 Node

[Edit Mesh](edit-mesh.md)、[Mesh Topology](mesh-topology.md)、[Mesh Sphere](mesh-sphere.md)。
