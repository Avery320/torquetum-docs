---
title: "Curve Middle"
description: "取得 Curve 總弧長一半處的 Point，不以參數中值或控制點平均代替。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 150
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要操作的正式 Curve，支援 Line、Polyline、Circle 與可重建的 Curve 定義。"
outputs:
  - name: "Midpoint"
    type: "Point"
    description: "沿目前曲線方向走過一半長度的位置。"
---

## 使用方式

接入有效 Curve。此節點等同以弧長比例 0.5 取得位置，支援 Preview 與 Bake。

對封閉曲線而言，結果是從接縫沿方向走過半圈的位置，不是圓心或面積重心。

## 輸入限制

需要可量測正長度的曲線；退化或無法重建的曲線可能回報錯誤。

## 相關 Node

[Point On Curve](point-on-curve.md)、[Length](curve-length.md)、[Average Point](../point/average-point.md)。
