---
title: "Curve Self Intersection"
description: "尋找多邊曲線內不同曲線段之間的自交與重疊事件。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 110
inputs:
  - name: "Curve"
    type: "Curve"
    description: "待檢查的曲線，例如包含多個邊的 Polyline。"
  - name: "Tolerance"
    type: "Number"
    description: "自交判定的幾何容差。"
    defaultValue: "1e-07"
outputs:
  - name: "Points"
    type: "Point List"
    description: "自身交點或重疊區段端點。"
  - name: "t A"
    type: "Number List"
    description: "事件在曲線第一處的正規化參數。"
  - name: "t B"
    type: "Number List"
    description: "同一事件在曲線第二處的正規化參數。"
  - name: "Overlap"
    type: "Boolean List"
    description: "事件是否來自重疊區段。"
---

## 使用方式

接入含有多個 Edge 的曲線，利用 Points 預覽自交位置。t A、t B 表示曲線上兩個相交的位置，可用於分割。一般相鄰段的共用端點及閉合接縫會排除在自交事件之外。

## 輸入限制

Tolerance 不小於 0。原生精確自交運算目前需要多邊曲線。單一 Line、Circle 或 Ellipse 輸出空清單，其他單邊曲線可能回報尚不支援。

## 相關 Node

[Curve | Curve](curve-curve.md)、[Multiple Curves](multiple-curves.md)、[Shatter](../curve/shatter.md)。
