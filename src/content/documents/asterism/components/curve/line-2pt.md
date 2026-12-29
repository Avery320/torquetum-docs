---
title: "Line 2Pt"
description: "以 Start 與 End 建立有方向的直線段，使用通用 Curve 插孔傳遞。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 10
inputs:
  - name: "Start"
    type: "Point"
    description: "線段起點。"
    defaultValue: "{\"kind\": \"point\", \"value\": [0, 0, 0]}"
  - name: "End"
    type: "Point"
    description: "線段終點。"
    defaultValue: "{\"kind\": \"point\", \"value\": [1, 0, 0]}"
outputs:
  - name: "Line"
    type: "Curve"
    description: "保留 Line 型別的直線 Curve，初始 Domain 為 [0, 1]。"
---

## 使用方式

接入兩個 Point，方向由 Start 指向 End。可接續 Length、End Points、Divide Curve 等通用 Curve 操作，並支援 Preview 與 Bake。

## 輸入限制

兩點相同時仍可建立 Line 資料，但其長度為零；後續幾何運算可能拒絕此退化線段。此節點不會自行延伸線段或設定無限直線。

## 相關 Node

[End Points](end-points.md)、[Length](curve-length.md)、[Point XYZ](../point/point-xyz.md)。
