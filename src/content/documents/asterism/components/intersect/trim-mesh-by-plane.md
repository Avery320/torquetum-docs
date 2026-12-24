---
title: "Trim Mesh By Plane"
description: "以自訂 Plane 裁切封閉 Mesh，保留原生核心定義的一側實體。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 190
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "有效、封閉且定向一致的 Triangle Mesh 實體。"
  - name: "Plane"
    type: "Plane"
    description: "切割平面，必須明確接入，沒有預設 World XY。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "裁切後的單一 Mesh 結果，可為空或含多個不相連部分。"
---

## 使用方式

以 Plane 原點設定位置，以 Normal 決定保留側向。需要相反一側時，反轉 Plane 法線再裁切。此操作只輸出一側；需要兩側結果時使用 Split Mesh By Plane。

輸出可 Preview 與 Bake，沒有新增切片 Curve 或 Cross Section。

## 輸入限制

只支援有效封閉、定向一致的 2-manifold Triangle Mesh。開放平面網格或退化／非流形資料可能被核心拒絕，不自動修補，也不會偷偷轉換 Surface 或 BRep。 Plane 必須明確接入。未留下體積時可能得到空 Mesh；不會以原模型作為替代結果。

## 相關 Node

[Flip Plane](../plane/flip-plane.md)、[Split Mesh By Plane](split-mesh-by-plane.md)。
