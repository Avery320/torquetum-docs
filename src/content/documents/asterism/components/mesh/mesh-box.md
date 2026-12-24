---
title: "Mesh Box"
description: "在指定平面建立長方體三角網格。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 40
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
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "封閉的三角網格長方體。"
---

## 使用方式

將 Plane 與三個尺寸接入，即可直接產生 Mesh。若後續需要檢查共用頂點、邊及面，將結果接入 Mesh Topology。

## 輸入限制

三軸尺寸皆須大於 0。

## 相關 Node

[Mesh Topology](mesh-topology.md)、[Center Box](../brep/center-box.md)。
