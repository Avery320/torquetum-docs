---
title: "Scale NU"
description: "依 Plane 局部座標，沿 X、Y、Z 獨立縮放 Geometry。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 50
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要變換的正式幾何，可為 Point、Plane、Curve、Mesh、Surface、BRep、Cross Section 或 Geometry Group。"
  - name: "Plane"
    type: "Plane"
    description: "操作所用的局部座標平面。"
    defaultValue: "World XY"
  - name: "X Factor"
    type: "Number"
    description: "局部 X 軸的有限非零倍率，可為負數。"
    defaultValue: "1"
  - name: "Y Factor"
    type: "Number"
    description: "局部 Y 軸的有限非零倍率，可為負數。"
    defaultValue: "1"
  - name: "Z Factor"
    type: "Number"
    description: "局部 Z 軸的有限非零倍率，可為負數。"
    defaultValue: "1"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "套用變換後的幾何，來源資料不被修改。"
  - name: "Transform"
    type: "Transform"
    description: "可供 Apply Transform 重複使用的仿射矩陣。"
---

## 使用方式

先將幾何映射到 Plane 局部座標，逐軸縮放，再映射回原空間。Plane 原點為縮放中心，局部軸決定縮放方向；不是固定沿世界軸。

Geometry 輸出可 Preview 與 Bake，Transform 是數值矩陣資料。變換只產生 Node 結果，不直接修改 Workspace 來源；Curve／Surface／BRep 會保留可重建的變換定義，型別細節可能改變，例如 Circle 轉為一般 Curve。

## 輸入限制

任一 Factor 為 0 都會被拒絕；需要壓平投影時，不能用零縮放代替。非等比縮放後，原始 Circle 等幾何可能保存為一般變換 Curve。

## 相關 Node

[Scale](scale.md)、[Orient](orient.md)、[Apply Transform](apply-transform.md)。
