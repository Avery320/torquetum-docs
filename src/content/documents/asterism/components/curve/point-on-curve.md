---
title: "Point On Curve"
description: "依正規化弧長 Factor 取得 Curve 上的 Point，0 為起點、1 為終點。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 330
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要操作的正式 Curve，支援 Line、Polyline、Circle 與可重建的 Curve 定義。"
outputs:
  - name: "Point"
    type: "Point"
    description: "由曲線起點沿方向走過指定長度比例的位置。"
controls:
  - name: "Factor"
    type: "Slider"
    description: "設定曲線總弧長的比例，與 Curve Domain 的參數不同。"
    defaultValue: "0.5"
    options: "有限數值，範圍 0 至 1。"
---

## 使用方式

接入 Curve，調整節點上的 Factor。0.25 代表從起點走過總長度的四分之一，0.5 等同 Curve Middle；不保證等於曲線參數的四分之一或中值。

Factor 是節點控制項，沒有對應的輸入插孔。結果支援 Preview 與 Bake。

## 輸入限制

Factor 固定在 [0, 1]。超出範圍時取最近的端點。需要有效正長度的 Curve；封閉曲線在 Factor 0 與 1 時回到同一接縫。

## 相關 Node

[Curve Middle](curve-middle.md)、[Divide Curve](divide-curve.md)、[Derivatives](derivatives.md)。
