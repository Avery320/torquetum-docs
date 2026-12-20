---
title: "Scale"
description: "以 Center 為固定中心，沿三軸等比例縮放幾何。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 40
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要變換的正式幾何，可為 Point、Plane、Curve、Mesh、Surface、BRep、Cross Section 或 Geometry Group。"
  - name: "Center"
    type: "Point"
    description: "變換中心。"
    defaultValue: "(0, 0, 0)"
  - name: "Factor"
    type: "Number"
    description: "有限且非零的比例，可為負數。"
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

Factor 2 放大兩倍，0.5 縮小一半；負值會同時反向三個座標軸。Factor 是無單位倍率，不隨專案長度單位調整。

Geometry 輸出可 Preview 與 Bake，Transform 是數值矩陣資料。變換只產生 Node 結果，不直接修改 Workspace 來源；Curve／Surface／BRep 會保留可重建的變換定義，型別細節可能改變，例如 Circle 轉為一般 Curve。

## 輸入限制

Factor 不可為 0，因為專案幾何變換必須可逆，不支援把幾何壓縮成零尺寸。

## 相關 Node

[Scale NU](scale-nu.md)、[Inverse Transform](inverse-transform.md)。
