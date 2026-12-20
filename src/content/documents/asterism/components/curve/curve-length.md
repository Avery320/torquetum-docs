---
title: "Length"
description: "透過曲線核心量測正式 Curve 的總長度，包含封閉曲線的閉合段。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 130
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要操作的正式 Curve，支援 Line、Polyline、Circle 與可重建的 Curve 定義。"
outputs:
  - name: "Length"
    type: "Number"
    description: "曲線總長，以專案長度單位輸出。"
---

## 使用方式

接入 Line、Polyline、Circle 或其他正式 Curve。多筆曲線會各自量測，不會加總成一個數值。

Polyline 的長度包含實際閉合線段；NURBS 等曲線依正式定義計算，不以 Viewer 顯示折線的長度代替。

## 輸入限制

曲線需可由核心重建，且長度大於核心採用的退化門檻。零長度或極短退化曲線可能回報錯誤，不保證輸出 0。

## 相關 Node

[Curve Middle](curve-middle.md)、[Divide Curve](divide-curve.md)、[Curve Domain](curve-domain.md)。
