---
title: "Horizontal Frame"
description: "在曲線指定參數位置建立世界水平 Plane，以切線的 XY 投影作為 X 軸。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 360
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要操作的正式 Curve，支援 Line、Polyline、Circle 與可重建的 Curve 定義。"
  - name: "Parameter"
    type: "Number"
    description: "正規化曲線參數，範圍 [0, 1]。"
    defaultValue: "0.5"
outputs:
  - name: "Frame"
    type: "Plane"
    description: "原點在曲線上，Normal 固定為世界 Z 軸的 Plane。"
---

## 使用方式

接入 Curve 與 Parameter。原點取該曲線位置，Normal 固定為 `[0, 0, 1]`；X 軸取曲線切線投影至 World XY 後的方向。

每個輸入參數產生一個 Plane，不會自行等分曲線。需要一串 Frame 時，可將 Divide Curve 的 Parameters 接入 Parameter。輸出支援 Preview 與 Bake。

## 輸入限制

Parameter 為正規化曲線參數，超出 [0, 1] 時取最近的端點。切線垂直於 World XY 或投影退化時，會回報無法決定水平 X 軸。

此節點沒有自訂參考 Plane；需要曲率座標時使用 Curve Frame。

## 相關 Node

[Divide Curve](divide-curve.md)、[Curve Domain](curve-domain.md)、[Curve Frame](curve-frame.md)。
