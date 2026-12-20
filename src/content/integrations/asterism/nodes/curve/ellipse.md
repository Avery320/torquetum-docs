---
title: "Ellipse"
description: "依 Plane 的局部 X、Y 半徑建立 Ellipse，並輸出兩個焦點。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 60
inputs:
  - name: "Plane"
    type: "Plane"
    description: "幾何所在的座標平面；未連線時使用 World XY。"
    defaultValue: "World XY"
  - name: "Radius 1"
    type: "Number"
    description: "Plane 局部 X 軸方向的半徑，必須大於零。"
    defaultValue: "1 m"
  - name: "Radius 2"
    type: "Number"
    description: "Plane 局部 Y 軸方向的半徑，必須大於零。"
    defaultValue: "0.5 m"
outputs:
  - name: "Ellipse"
    type: "Curve"
    description: "保存橢圓定義的封閉 Curve。"
  - name: "Focus 1"
    type: "Point"
    description: "沿較長半軸負方向的焦點。"
  - name: "Focus 2"
    type: "Point"
    description: "沿較長半軸正方向的焦點。"
---

## 使用方式

Plane 原點為橢圓中心。兩個半徑分別對應局部 X、Y，不要求 Radius 1 一定較大；焦點會位於較長的軸上。焦距由 `√|Radius 1² − Radius 2²|` 決定。

兩個半徑相等時焦點都位於中心。橢圓與焦點皆可 Preview 或 Bake。

## 輸入限制

兩個半徑必須有限且大於 0；控制項依專案長度單位顯示。輸出為 Curve 與 Point，不會直接建立填滿的 Surface。

## 相關 Node

[Circle](circle.md)、[End Points](end-points.md)、[Length](curve-length.md)。
