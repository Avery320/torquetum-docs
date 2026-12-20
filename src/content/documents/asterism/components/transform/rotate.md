---
title: "Rotate"
description: "以 Plane 原點為中心、Normal 為軸，將幾何旋轉指定度數。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 20
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要變換的正式幾何，可為 Point、Plane、Curve、Mesh、Surface、BRep、Cross Section 或 Geometry Group。"
  - name: "Angle"
    type: "Number"
    description: "有限旋轉角，以度表示，可為負數。"
    defaultValue: "0"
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

預設繞世界 Z 軸旋轉；修改 Plane 原點可改旋轉中心，修改 Normal 可改旋轉軸。Angle 使用度數，不是 Grasshopper 部分元件常用的弧度。

Geometry 輸出可 Preview 與 Bake，Transform 是數值矩陣資料。變換只產生 Node 結果，不直接修改 Workspace 來源；Curve／Surface／BRep 會保留可重建的變換定義，型別細節可能改變，例如 Circle 轉為一般 Curve。

## 相關 Node

[Rotate 3D](rotate-3d.md)、[Polar Array](polar-array.md)、[Construct Plane](../plane/construct-plane.md)。
