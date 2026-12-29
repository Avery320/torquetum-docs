---
title: "Section Edge Curves"
description: "取得 Surface、BRep 或 Mesh 與平面的交線、孤立點及網格來源面索引。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 40
inputs:
  - name: "Shape"
    type: "Mesh, Surface or BRep"
    description: "參與幾何運算的形體。"
  - name: "Plane"
    type: "Plane"
    description: "任意正式 Plane，預設 World XY。"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "每個原生非退化 Section Edge 對應一條精確 Curve；不連接或分群，支援 Preview／Bake。"
  - name: "Isolated Points"
    type: "Point List"
    description: "Isolated Points 的點清單。"
  - name: "Mesh Face Indices"
    type: "Number Tree"
    description: "Mesh Face Indices 的數值，保留 Data Tree 分支。"
---

## 使用方式

將 Shape 與 Plane 接入即可取得切片交線。Surface 與 BRep 使用精確原生交線，Mesh 則由網格面求交。Isolated Points 回傳單獨接觸位置，Mesh Face Indices 適用於追蹤各網格交線的來源面。

## 輸入限制

無相交事件時相應清單為空。交線及索引只對相同來源幾何及切片平面有效。

## 相關 Node

[Surface Slice](brep-slice.md)、[Mesh Slice](mesh-slice.md)。
