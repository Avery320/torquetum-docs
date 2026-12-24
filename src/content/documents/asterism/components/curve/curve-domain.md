---
title: "Curve Domain"
description: "讀取 Curve 的原始 Domain，並可為 Curve 輸出指派新的參數區間。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 310
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要操作的正式 Curve，支援 Line、Polyline、Circle 與可重建的 Curve 定義。"
  - name: "Domain"
    type: "Interval"
    description: "可選的新參數區間；未連線時不改變曲線。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "未連接 Domain 時傳遞原曲線；連接時輸出採用新 Domain 的曲線。"
  - name: "Domain"
    type: "Interval"
    description: "目前實作回報輸入 Curve 原本的區間，並非套用新區間後的值。"
---

## 使用方式

只接 Curve 時，可讀取其 Domain。另接入 Construct Domain，可重新指派 Curve 輸出的參數區間；幾何形狀、位置與長度不改變。

目前 Domain 輸出仍回報輸入曲線的原區間。需要讀取重新指派後的區間時，可將 Curve 輸出再接入另一個未連接 Domain 的 Curve Domain。

Derivatives、Curve Frame 等求值節點會將 [0, 1] 對應到曲線本身的區間。

Curve 輸出支援 Preview 與 Bake。Derivatives、Curve Frame 與 Horizontal Frame 的 Parameter 依該曲線的 Domain 解讀。

## 輸入限制

新區間必須有限且嚴格遞增，不接受相等或反向端點。此操作不是截取曲線，也不改變 Point On Curve 使用的弧長比例。

## 相關 Node

[Construct Domain](../parameter/construct-domain.md)、[Derivatives](derivatives.md)、[Point On Curve](point-on-curve.md)。
