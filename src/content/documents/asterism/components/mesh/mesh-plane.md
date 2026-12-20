---
title: "Mesh Plane"
description: "在 Plane 的局部 X、Y 區間建立規則三角網格，以兩個 Count 指定分格數。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 20
inputs:
  - name: "Plane"
    type: "Plane"
    description: "網格所在平面。"
    defaultValue: "World XY"
  - name: "X Domain"
    type: "Interval"
    description: "局部 X 軸的遞增端點區間，使用專案長度單位。"
    defaultValue: "[-0.5, 0.5]"
  - name: "Y Domain"
    type: "Interval"
    description: "局部 Y 軸的遞增端點區間，使用專案長度單位。"
    defaultValue: "[-0.5, 0.5]"
  - name: "X Count"
    type: "Number"
    description: "X 方向的分格數，必須為正整數。"
    defaultValue: "10"
  - name: "Y Count"
    type: "Number"
    description: "Y 方向的分格數，必須為正整數。"
    defaultValue: "10"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "含頂點、三角形索引、頂點法線與 UV 的平面網格。"
---

## 使用方式

以 Construct Domain 指定 X、Y 範圍。Count 表示分格數：頂點數為 `(X Count + 1) × (Y Count + 1)`，每格拆成兩個三角形，三角形總數為 `2 × X Count × Y Count`。

面朝向與 Plane 的 Normal 一致。結果支援 Preview 與 Bake，可接 Face Normals 或 Deconstruct Triangle Mesh。

## 輸入限制

Count 必須為至少 1 的整數。區間端點使用專案長度單位，必須有限且嚴格遞增。

這是開放的平面網格，不是封閉實體；不能直接假設可用於 Mesh Project、Slice 或實體 Boolean。

## 相關 Node

[Construct Domain](../parameter/construct-domain.md)、[Construct Plane](../plane/construct-plane.md)、[Face Normals](face-normals.md)。
