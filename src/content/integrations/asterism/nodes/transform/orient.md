---
title: "Orient"
description: "將 Geometry 由 Source Plane 的座標系映射至 Target Plane。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 70
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要變換的正式幾何，可為 Point、Plane、Curve、Mesh、Surface、BRep、Cross Section 或 Geometry Group。"
  - name: "Source Plane"
    type: "Plane"
    description: "原參考座標系。"
    defaultValue: "World XY"
  - name: "Target Plane"
    type: "Plane"
    description: "目標參考座標系。"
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

依 `目標座標基底 × 來源座標基底的反矩陣` 建立變換，同時改變位置與方向。Plane 為正交單位座標系，因此不是以兩平面的顯示尺寸決定縮放。

這是座標系定向，不是把幾何投影或壓平到目標 Plane。Geometry 輸出可 Preview 與 Bake，Transform 是數值矩陣資料。變換只產生 Node 結果，不直接修改 Workspace 來源；Curve／Surface／BRep 會保留可重建的變換定義，型別細節可能改變，例如 Circle 轉為一般 Curve。

## 相關 Node

[Construct Plane](../plane/construct-plane.md)、[Move](move.md)、[Rotate](rotate.md)。
