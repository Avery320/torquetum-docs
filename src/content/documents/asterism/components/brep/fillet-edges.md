---
title: "Fillet Edge"
description: "依邊索引及 Rail Measure 建立圓角、倒角、變半徑圓角或曲率銜接。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 390
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要加工的原生 Surface 或 BRep，邊索引對應此來源。"
  - name: "Blend"
    type: "Text"
    description: "選擇 Fillet、Chamfer 或 Variable Fillet。"
    defaultValue: "Fillet"
    options: "Fillet / Chamfer / Variable Fillet / Curvature Blend。接線值依序為 fillet / chamfer / variable / curvature。"
  - name: "Rail Measure"
    type: "Select"
    description: "邊角尺寸的量測基準，可自動選擇或使用指定半徑、邊距或兩側交線距離。"
    defaultValue: "native"
    options: "Automatic / Rolling Ball Radius / Distance from Edge / Distance between Rails。接線值依序為 native / ball / edge / rails。"
  - name: "Edge Indices"
    type: "Number List"
    description: "來源邊的零起始索引清單。"
  - name: "Radius / Distance"
    type: "Number"
    description: "固定模式的共同圓角半徑或斜角距離，使用專案長度單位。"
    defaultValue: "1"
  - name: "Edge Radii / Distances"
    type: "Number List"
    description: "固定模式可依邊提供尺寸。變半徑模式可提供共用的半徑序列。"
    defaultValue: "[]"
  - name: "Variable Fillet Positions"
    type: "Number List"
    description: "變半徑模式中共用的正規化位置序列。"
    defaultValue: "[0, 1]"
  - name: "Radii by Edge"
    type: "Number List by Edge"
    description: "選用的逐邊半徑清單，外層按所選邊順序排列。"
    defaultValue: "[]"
  - name: "Positions by Edge"
    type: "Number List by Edge"
    description: "選用的逐邊正規化位置清單，與逐邊半徑一一對應。"
    defaultValue: "[]"
  - name: "Tangent Chain"
    type: "Boolean"
    description: "啟用時依切線條件自動擴充所選邊。"
    defaultValue: "false"
  - name: "Tangent Angle"
    type: "Number"
    description: "切線鏈所使用的角度容差，單位為度。"
    defaultValue: "1"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "加工結果的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "來源與結果拓撲的生成、修改及刪除關係。"
---

## 使用方式

- **Fillet** 使用 Radius / Distance 作為圓角半徑。
- **Chamfer** 使用 Radius / Distance 作為倒角距離。
- **Variable Fillet** 使用位置及半徑序列。例如單一邊的 Variable Fillet Positions = [0, 1]，Edge Radii / Distances = [1, 2]，即可在同一邊的兩端使用不同半徑。

固定尺寸若因邊而異，可使用 Edge Radii / Distances。變半徑若需為不同邊設定不同序列，提供 Radii by Edge 與 Positions by Edge，每筆對應一條邊。未提供逐邊清單的一側會使用共用序列。

Curvature Blend 提供平面相鄰面之間的曲率銜接，適用於相容的獨立稜邊。Rail Measure 可指定 Automatic、Rolling Ball Radius、Distance from Edge 或 Distance between Rails，以對應不同的尺寸量測依據。

## 輸入限制

索引須有效且不同，所有半徑與距離皆須為正值。固定模式的個別尺寸數量須與 Edge Indices 一致，並關閉 Tangent Chain。變半徑模式的每個半徑都須具有對應且不同的 0 至 1 位置，若啟用 Tangent Chain，逐邊清單須符合擴充後的邊數。Tangent Angle 介於 0 至 180 度。可先使用 BRep Topology 查詢邊與鄰接面。

## 相關 Node

[BRep Topology](brep-topology.md)、[BRep Edges](brep-edges.md)。
