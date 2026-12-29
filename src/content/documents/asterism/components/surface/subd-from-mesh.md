---
title: "SubD from Mesh"
description: "由 Mesh 建立 SubD 控制網格，支援銳邊、角點及插值約束。"
groupId: surface
group: Surface
groupOrder: 48
category: "SubD"
order: 10
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Crease Edge IDs"
    type: "Number List"
    description: "選填，需要保留銳邊的控制邊 ID。"
  - name: "Corner Vertex IDs"
    type: "Number List"
    description: "選填，需要保留角點的控制頂點 ID。"
  - name: "Interpolate Vertices"
    type: "Boolean"
    description: "是否先調整控制網格以插值原頂點位置。"
    defaultValue: "false"
outputs:
  - name: "SubD"
    type: "SubD"
    description: "含控制網格及銳邊、角點標記的細分資料。"
---

## 使用方式

接入有效 Mesh，若有特定位置需要保留銳利形狀，可用 Crease Edge IDs 與 Corner Vertex IDs 提供控制拓撲索引。Interpolate Vertices 開啟時調整控制點，使細分極限點對應原始位置。SubD 為後續細分使用的控制資料，接 Mesh from SubD 可取得可 Preview 和 Bake 的 Mesh。

## 輸入限制

控制網格須具有效、定向一致的流形拓撲，銳邊及角點 ID 須對應來源控制拓撲。

## 相關 Node

[Mesh from SubD](mesh-from-subd.md)、[SubD Edges](subd-edges.md)、[SubD Vertices](subd-vertices.md)。
