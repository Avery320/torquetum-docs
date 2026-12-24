---
title: "Mesh Sphere"
description: "建立可調整細分程度的三角球面網格。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 50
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
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "封閉的三角球面網格。"
---

## 使用方式

設定 Radius 與 Detail 後預覽球面。先使用較低 Detail 檢查尺寸，再依後續分析或顯示需要提高細分等級。

## 輸入限制

Radius 必須大於 0，Detail 必須為 0 至 6 的整數。

## 相關 Node

[Remesh](remesh.md)、[Sphere](../brep/sphere.md)。
