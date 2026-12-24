---
title: "Curve Seam"
description: "沿弧長移動封閉 Curve 的接縫或起始位置。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 480
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要調整接縫的封閉 Curve。"
  - name: "Length"
    type: "Number"
    description: "相對原本接縫的有號弧長移動值，使用 Project 長度單位。"
    defaultValue: "0"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "接縫重新配置的封閉 Curve。"
---

## 使用方式

可在 Loft 或後續路徑取樣前將各封閉輪廓的接縫對齊。Length = 0 代表原起始位置。沿正方向移動以設定新的取樣起點。

## 輸入限制

輸入必須為有效封閉曲線，Length 須有限。核心依曲線能否重新設定接縫決定結果。

## 相關 Node

[Closed Curve](closed-curve.md)、[End Points](end-points.md)、[Loft](../surface/loft.md)。
