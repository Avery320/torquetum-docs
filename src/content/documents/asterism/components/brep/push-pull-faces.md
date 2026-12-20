---
title: "Push/Pull Faces"
description: "沿選定面的外法線移動面，並更新周圍的幾何。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 240
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要操作的 Surface 或 BRep。索引須對應到此來源的拓樸。"
  - name: "Face Indices"
    type: "Number List"
    description: "來源 Face 的零起始索引清單，不可重複。"
  - name: "Distance"
    type: "Number"
    description: "所有選定面的共同移動距離，使用專案長度單位，可為正或負。"
    defaultValue: "1"
  - name: "Face Distances"
    type: "Number List"
    description: "選用。依 Face Indices 順序提供各面的個別距離。"
    defaultValue: "[]"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "操作完成後的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "原本與結果拓樸間的生成、修改及刪除關係。"
---

## 使用方式

接入 BRep 與要調整的面索引。使用 Distance 同步移動選定面，或以 Face Distances 分別控制每一個面。檢視結果後可繼續進行其他實體編輯。

## 輸入限制

個別距離數量必須與選取面數相同。移動後須能形成有效幾何，過大距離或不相容的相鄰面可能使操作失敗。

## 相關 Node

[BRep Topology](brep-topology.md)、[Remove Faces](remove-faces.md)。
