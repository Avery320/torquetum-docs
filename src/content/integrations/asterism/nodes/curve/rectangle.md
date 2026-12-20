---
title: "Rectangle"
description: "以 Plane 局部 X、Y 區間建立矩形 Curve，可加入圓角並量測周長。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 40
inputs:
  - name: "Plane"
    type: "Plane"
    description: "幾何所在的座標平面；未連線時使用 World XY。"
    defaultValue: "World XY"
  - name: "X Size"
    type: "Interval"
    description: "局部 X 軸的遞增端點區間，使用專案長度單位。"
    defaultValue: "[-0.5, 0.5]"
  - name: "Y Size"
    type: "Interval"
    description: "局部 Y 軸的遞增端點區間，使用專案長度單位。"
    defaultValue: "[-0.5, 0.5]"
  - name: "Radius"
    type: "Number"
    description: "圓角半徑；0 表示不加圓角。"
    defaultValue: "0"
outputs:
  - name: "Rectangle"
    type: "Curve"
    description: "保存矩形與圓角定義的封閉 Curve。"
  - name: "Length"
    type: "Number"
    description: "含圓角的周長，以專案長度單位輸出。"
---

## 使用方式

使用 Construct Domain 建立 X Size 與 Y Size。這兩個輸入是區間，不是單一寬度／高度；例如 X Size 為 `[0, 2]`，矩形會位於 Plane 局部 X 的 0 至 2。

Radius 大於 0 時建立圓角。輸出保留正式曲線定義，支援 Preview、Bake 與後續曲線運算。

## 輸入限制

區間端點必須有限且嚴格遞增。區間端點和 Radius 都使用專案長度單位。

Radius 必須非負；尺寸與半徑無法形成合法圓角時，核心可能拒絕建立，不會自動縮小半徑。結果是 Curve，不是 Surface。

## 相關 Node

[Construct Domain](../parameter/construct-domain.md)、[Polygon](polygon.md)、[Length](curve-length.md)。
