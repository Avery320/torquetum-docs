---
title: "Rotate 3D"
description: "以通過 Center 的 Axis 向量為旋轉軸，旋轉 Geometry。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 30
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要變換的正式幾何，可為 Point、Plane、Curve、Mesh、Surface、BRep、Cross Section 或 Geometry Group。"
  - name: "Angle"
    type: "Number"
    description: "有限旋轉角，以度表示。"
    defaultValue: "0"
  - name: "Center"
    type: "Point"
    description: "變換中心。"
    defaultValue: "(0, 0, 0)"
  - name: "Axis"
    type: "Vector"
    description: "旋轉軸方向，需有效非零。"
    defaultValue: "[0, 0, 1]"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "套用變換後的幾何，來源資料不被修改。"
  - name: "Transform"
    type: "Transform"
    description: "可供 Apply Transform 重複使用的仿射矩陣。"
---

## 使用方式

Center 是軸通過的位置，Axis 是方向，不是軸的終點。Angle 可正、可負；向量由上游旋轉運算單位化。

Geometry 輸出可 Preview 與 Bake，Transform 是數值矩陣資料。變換只產生 Node 結果，不直接修改 Workspace 來源；Curve／Surface／BRep 會保留可重建的變換定義，型別細節可能改變，例如 Circle 轉為一般 Curve。

## 輸入限制

Center、Axis 與 Angle 需有限，零或過小而無法單位化的軸無法使用。輸入需為正式幾何，Vector 資料本身不視為 Geometry。

## 相關 Node

[Rotate](rotate.md)、[Apply Transform](apply-transform.md)。
