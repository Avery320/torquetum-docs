---
title: "Plane Surface"
description: "以 Plane 與局部 U、V 範圍建立有邊界的矩形平面 Surface。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 10
inputs:
  - name: "Plane"
    type: "Plane"
    description: "平面位置與座標軸。接入 Point 時，以該點為原點並採世界 XY 軸。"
    defaultValue: "World XY"
  - name: "U Domain"
    type: "Interval"
    description: "外框在局部 X 軸的遞增區間，使用專案長度單位。"
    defaultValue: "[-0.5, 0.5]"
  - name: "V Domain"
    type: "Interval"
    description: "外框在局部 Y 軸的遞增區間，使用專案長度單位。"
    defaultValue: "[-0.5, 0.5]"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "保存正式平面定義與顯示網格的矩形曲面。"
---

## 使用方式

使用 Construct Domain 建立兩個範圍。外框依 Plane 的 X、Y 軸定位，建立單一平面 Face。結果支援 Preview、Bake、Surface Domain、Divide Surface 與 Area。

輸入區間決定外框的實際尺寸。Point On UV 會將 [0, 1] 的 U、V 對應到這兩個區間，再依 Plane 的局部 X、Y 軸求值。

## 輸入限制

區間端點使用專案長度單位，必須有限且嚴格遞增。

這是有邊界的單一 Surface，沒有厚度，也不是封閉 Solid。需要 Triangle Mesh 時可明確接入 Mesh BRep。

## 相關 Node

[Construct Domain](../parameter/construct-domain.md)、[Construct Plane](../plane/construct-plane.md)、[Surface Domain](surface-domain.md)、[Mesh BRep](../mesh/mesh-brep.md)。
