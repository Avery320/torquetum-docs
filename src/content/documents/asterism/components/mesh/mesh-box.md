---
title: "Mesh Box"
description: "在指定平面建立長方體網格，可控制三軸分段數。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 60
inputs:
  - name: "Plane"
    type: "Plane"
    description: "建立位置與局部座標方向，省略時使用 World XY。"
  - name: "X Size"
    type: "Number"
    description: "沿局部 X 軸的尺寸，使用專案長度單位。"
    defaultValue: "1"
  - name: "Y Size"
    type: "Number"
    description: "沿局部 Y 軸的尺寸。"
    defaultValue: "1"
  - name: "Z Size"
    type: "Number"
    description: "沿平面法向的尺寸。"
    defaultValue: "1"
  - name: "X Count"
    type: "Number"
    description: "選填的 X 方向分段數，正整數。"
  - name: "Y Count"
    type: "Number"
    description: "選填的 Y 方向分段數，正整數。"
  - name: "Z Count"
    type: "Number"
    description: "選填的 Z 方向分段數，正整數。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "封閉的長方體 Mesh，指定分段數時具有邏輯四邊面。"
---

## 使用方式

將 Plane 與三個尺寸接入，即可直接產生 Mesh。若後續需要檢查共用頂點、邊及面，將結果接入 Mesh Topology。

X/Y/Z Count 可分別指定沿三軸的分段數。未提供任何 Count 時使用 BRep Box 的離散網格；啟用分段時未設定的軸採 1，並以邏輯四邊面建立規則表面網格。

## 輸入限制

三軸尺寸皆須大於 0。

## 相關 Node

[Mesh Topology](mesh-topology.md)、[Center Box](../brep/center-box.md)。
