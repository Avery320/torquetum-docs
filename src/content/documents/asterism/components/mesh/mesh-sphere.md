---
title: "Mesh Sphere"
description: "建立可調整細分方式的球面網格。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 70
inputs:
  - name: "Plane"
    type: "Plane"
    description: "球心位置取自 Plane 的原點，省略時位於世界原點。"
  - name: "Radius"
    type: "Number"
    description: "球半徑，使用專案長度單位。"
    defaultValue: "1"
  - name: "Detail"
    type: "Number"
    description: "球面三角形的細分等級，數值越大面數越多。"
    defaultValue: "2"
  - name: "Longitude Count"
    type: "Number"
    description: "經度方向的分段數，至少 3。"
  - name: "Latitude Count"
    type: "Number"
    description: "緯度方向的分段數，至少 2。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "封閉球面網格，經緯分段方式支援邏輯四邊面。"
---

## 使用方式

設定 Plane 與 Radius，可用 Detail 建立 Icosphere。若提供 Longitude Count 或 Latitude Count，改用經緯線分段的球形網格；兩種方式適合不同的網格拓撲需求。

## 輸入限制

Radius 必須為正數。Detail 為 0 至 6 的整數，經度分段至少 3、緯度至少 2。

## 相關 Node

[Remesh](remesh.md)、[Sphere](../brep/sphere.md)。
