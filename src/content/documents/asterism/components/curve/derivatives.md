---
title: "Derivatives"
description: "在 [0, 1] 的指定參數位置取得 Point 與一階導數。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 580
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要操作的正式 Curve，支援 Line、Polyline、Circle 與可重建的 Curve 定義。"
  - name: "Parameter"
    type: "Number"
    description: "正規化曲線參數，範圍 [0, 1]。"
    defaultValue: "0.5"
outputs:
  - name: "Point"
    type: "Point"
    description: "該參數位置的曲線點。"
  - name: "First Derivative"
    type: "Vector"
    description: "相對於正規化參數的一階導數，包含方向與大小。"
  - name: "Corner Angle (°)"
    type: "Number"
    description: "曲線交接處的轉角，以度表示。"
---

## 使用方式

例如曲線的原始區間是 `[10, 20]`，輸入 0.5 會取樣原始參數 15。Divide Curve 與 Curve Closest Point 的參數輸出可直接接入。

一階導數以 [0, 1] 的參數尺度計算。Point 可 Preview 或 Bake。

Corner Angle (°) 可用來檢視分段曲線在取樣位置的轉角。

## 輸入限制

Parameter 必須為有限數。超出 [0, 1] 時取最近的端點。曲線需可重建並能在該位置求導；折點處可能有不同方向的導數。

## 相關 Node

[Curve Domain](curve-domain.md)、[Divide Curve](divide-curve.md)、[Curve Frame](curve-frame.md)。
