---
title: "Area"
description: "從正式 Surface 或 BRep 讀取所有 Face 的面積與面積加權重心。"
groupId: surface
group: Surface
groupOrder: 48
category: "Analysis"
order: 240
inputs:
  - name: "Geometry"
    type: "Surface or BRep"
    description: "要分析的正式 Surface 或 BRep；不接受 Mesh。"
outputs:
  - name: "Area"
    type: "Number"
    description: "各 Face 的面積總和，依專案以 m²、cm² 或 mm² 輸出。"
  - name: "Centroid"
    type: "Point"
    description: "以各 Face 面積加權計得的重心位置。"
---

## 使用方式

接入 Surface，或 Center Box 等 BRep。計算依正式幾何，不從顯示用三角網格估算。BRep 結果為所有 Face 面積總和，Centroid 是面積重心，不是體積重心。

Centroid 支援 Preview 與 Bake。

## 輸入限制

需要可重建且總面積為有效正值的幾何；無面、零面積或無效質量資料會回報錯誤。此節點不自動將 Mesh 轉成 Surface／BRep，也不會把相交或重疊的多個模型先做聯集。

## 範例

在 mm 專案建立邊長 10 mm 的平面正方形，Area 會輸出 100，對應 100 mm²。

## 相關 Node

[Plane Surface](plane-surface.md)、[Boundary Surface](boundary-surface.md)、[Surface 參數](../parameter/surface.md)、[BRep 參數](../parameter/brep.md)。
