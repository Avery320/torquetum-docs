---
title: "Curve Kinks"
description: "找出 Curve 中切線轉角超過指定角度的接續位置。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 280
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要檢查折角的 Curve。"
  - name: "Angle (°)"
    type: "Number"
    description: "切線轉角閾值，單位為度。"
    defaultValue: "1"
outputs:
  - name: "Points"
    type: "Point List"
    description: "切線方向出現超過閾值的角點。"
  - name: "Edge Indices"
    type: "Number List"
    description: "與角點對應的原生 Edge 索引。"
  - name: "Angles"
    type: "Number List"
    description: "各接續處的切線轉角，單位為度。"
---

## 使用方式

將 Polyline 或由多段 Curve 組合的曲線接入，Angle 可設定為 1° 以找出明顯轉角。根據 Angles 判斷曲線是否需要倒圓或重新接續。

## 輸入限制

Angle 需介於 0° 與 180°。輸出索引依當前曲線的原生 Edge 順序。

## 相關 Node

[Explode](explode.md)、[Fillet](fillet.md)、[Curvature](curvature.md)。
