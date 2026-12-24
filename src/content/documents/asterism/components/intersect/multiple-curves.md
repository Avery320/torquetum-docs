---
title: "Multiple Curves"
description: "對曲線清單的每對不同曲線計算相交與重疊事件。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 100
inputs:
  - name: "Curves"
    type: "Curve List"
    description: "要相互求交的曲線清單。"
  - name: "Tolerance"
    type: "Number"
    description: "相交事件的幾何容差。"
    defaultValue: "1e-07"
outputs:
  - name: "Points"
    type: "Point List"
    description: "所有曲線配對的交點及重疊端點。"
  - name: "t A"
    type: "Number List"
    description: "各事件在第一條曲線的正規化參數。"
  - name: "t B"
    type: "Number List"
    description: "各事件在第二條曲線的正規化參數。"
  - name: "Overlap"
    type: "Boolean List"
    description: "各事件是否為重疊區段端點。"
  - name: "Indices A"
    type: "Number List"
    description: "第一條曲線在原清單的零起始索引。"
  - name: "Indices B"
    type: "Number List"
    description: "第二條曲線在原清單的零起始索引。"
---

## 使用方式

把多條曲線放入同一清單後接入 Curves。各輸出清單的相同索引代表同一相交事件。以 Indices A、Indices B 取得原始曲線，再依相對參數分割或組織幾何。來自不同曲線配對的事件可落在同一個世界座標。

## 輸入限制

Tolerance 不小於 0。只有不同曲線之間進行配對，單一曲線的自身交點可使用 Curve Self Intersection。

## 相關 Node

[Curve | Curve](curve-curve.md)、[Curve Self Intersection](curve-self-intersection.md)、[Shatter](../curve/shatter.md)。
