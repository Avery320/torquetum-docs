---
title: "Volume"
description: "計算封閉 BRep 或三角實體網格的體積與體積重心。"
groupId: brep
group: BRep
groupOrder: 49
category: "Analysis"
order: 160
inputs:
  - name: "BRep or Mesh"
    type: "BRep or Mesh"
    description: "有效封閉實體 BRep 或可形成實體的三角網格。"
outputs:
  - name: "Volume"
    type: "Number"
    description: "體積總和，依專案以 m³、cm³ 或 mm³ 輸出。"
  - name: "Centroid"
    type: "Point"
    description: "按體積加權的重心位置。"
---

## 使用方式

BRep 由正式實體幾何計算體積。Mesh 使用封閉三角面的實體體積運算，建議先確認 Mesh Topology 的 Closed、Manifold 與 Oriented。Centroid 可 Preview 與 Bake。可搭配 Area 取得表面積。

## 輸入限制

BRep 必須含有效 Solid，Mesh 必須為有效的封閉且繞序一致的流形網格。零體積、非正值或無效質量資料會回報錯誤。

## 相關 Node

[Center Box](center-box.md)、[Mesh Topology](../mesh/mesh-topology.md)、[Area](../surface/area.md)。
