---
title: "Mirror"
description: "以 Plane 作為鏡面，反射 Geometry 並輸出鏡射矩陣。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 60
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要變換的正式幾何，可為 Point、Plane、Curve、Mesh、Surface、BRep、Cross Section 或 Geometry Group。"
  - name: "Plane"
    type: "Plane"
    description: "操作所用的局部座標平面。"
    defaultValue: "World XY"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "套用變換後的幾何，來源資料不被修改。"
  - name: "Transform"
    type: "Transform"
    description: "可供 Apply Transform 重複使用的仿射矩陣。"
---

## 使用方式

預設鏡面為 World XY，因此 Z 座標反號。Plane 原點決定鏡面位置，Normal 決定鏡面方向；位於鏡面上的點位置不變。

Geometry 輸出可 Preview 與 Bake，Transform 是數值矩陣資料。變換只產生 Node 結果，不直接修改 Workspace 來源；Curve／Surface／BRep 會保留可重建的變換定義，型別細節可能改變，例如 Circle 轉為一般 Curve。

## 相關 Node

[Construct Plane](../plane/construct-plane.md)、[Apply Transform](apply-transform.md)、[Orient](orient.md)。
