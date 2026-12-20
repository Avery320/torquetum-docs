---
title: "Volume"
description: "讀取 BRep 中 Solid 的體積總和與體積加權重心。"
groupId: brep
group: BRep
groupOrder: 49
category: "Analysis"
order: 160
inputs:
  - name: "BRep"
    type: "BRep"
    description: "要操作的正式 BRep。"
outputs:
  - name: "Volume"
    type: "Number"
    description: "有效 Solid 的體積總和，依專案以 m³、cm³ 或 mm³ 輸出。"
  - name: "Centroid"
    type: "Point"
    description: "依各 Solid 體積加權的重心位置。"
---

## 使用方式

接入有效封閉實體 BRep，計算體積與重心。Centroid 可 Preview 與 Bake。

## 輸入限制

沒有 Solid、總體積非正值或質量資料無效時回報錯誤。開放殼體、未封蓋 Extrude 或僅經縫合的 Faceted BRep 不保證具有有效體積。體積重心不同於 Area 的面積重心。

## 相關 Node

[Center Box](center-box.md)、[Sphere](sphere.md)、[Area](../surface/area.md)。
