---
title: "Edit Mesh"
description: "以統一的網格編輯節點處理法向、焊接、繞序與基本修復。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 340
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "待編輯的 Mesh。"
  - name: "Operation"
    type: "Text"
    description: "選擇需要執行的網格編輯。"
    defaultValue: "Vertex Normals"
    options: "Vertex Normals / Weld / Unweld / Unify Normals / Flip / Repair。接線值依序為 normals / weld / unweld / unify / flip / repair。"
  - name: "Crease Angle"
    type: "Number"
    description: "法向平滑的折角閾值，單位為度。"
    defaultValue: "30"
  - name: "Tolerance"
    type: "Number"
    description: "幾何容差，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-07"
  - name: "Flip Vertex Normals"
    type: "Boolean"
    description: "Flip 模式下是否反轉頂點法向量。"
    defaultValue: "true"
  - name: "Flip Face Normals"
    type: "Boolean"
    description: "Flip 模式下是否獨立反轉幾何面法向。"
    defaultValue: "true"
  - name: "Reverse Face Orientation"
    type: "Boolean"
    description: "Flip 模式下是否反轉面索引繞序。"
    defaultValue: "true"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "完成指定網格編輯的 Mesh。"
  - name: "Flipped Faces"
    type: "Number"
    description: "反轉處理的面數。"
---

## 使用方式

- **Vertex Normals** 依 Crease Angle 重建頂點法向。
- **Weld / Unweld** 依容差合併相容頂點或拆開各面頂點。
- **Unify Normals** 統一相鄰面的方向。
- **Flip** 可分別選擇反轉頂點法向、面法向及面繞序。
- **Repair** 清理重複及退化面並整理繞序。

Flipped Faces 回傳處理過程中的面反轉數量，搭配 Mesh Topology 檢查結果。

## 輸入限制

Crease Angle 介於 0 至 180 度，Tolerance 非負。Repair 不自動填補開口。

## 相關 Node

[Face Normals](face-normals.md)、[Mesh Topology](mesh-topology.md)、[Mesh Edges](mesh-edges.md)。
