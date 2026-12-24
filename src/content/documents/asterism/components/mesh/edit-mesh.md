---
title: "Edit Mesh"
description: "以統一的網格編輯節點處理法向、焊接、繞序與基本修復。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 210
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "待編輯的三角網格。"
  - name: "Operation"
    type: "Text"
    description: "選擇需要執行的網格編輯。"
    defaultValue: "Vertex Normals"
    options: "Vertex Normals / Weld / Unweld / Unify Normals / Flip / Repair。接線值依序為 normals / weld / unweld / unify / flip / repair。"
  - name: "Crease Angle"
    type: "Number"
    description: "法向平滑的折角閾值，單位為度。"
    defaultValue: "30"
  - name: "Weld Tolerance"
    type: "Number"
    description: "比較頂點位置的焊接容差，使用專案長度單位。"
    defaultValue: "1e-07"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "完成指定網格編輯的 Mesh。"
---

## 使用方式

- **Vertex Normals** 依 Crease Angle 重建頂點法向與折線效果。
- **Weld** 合併容差內重合的相容頂點，保留必要的法向與 UV 接縫。
- **Unweld** 讓三角面各自擁有頂點與面法向。
- **Unify Normals** 統一相鄰面的繞序。
- **Flip** 反轉三角面繞序與法向。
- **Repair** 移除重複及退化三角面並整理繞序。

可將結果接入 Mesh Topology 檢查處理後的狀態。

## 輸入限制

Crease Angle 介於 0 至 180 度，Weld Tolerance 不小於 0。Repair 不會自動填補開口，Unify Normals 後仍可依需要使用 Flip 調整整體朝向。

## 相關 Node

[Face Normals](face-normals.md)、[Mesh Topology](mesh-topology.md)、[Mesh Edges](mesh-edges.md)。
