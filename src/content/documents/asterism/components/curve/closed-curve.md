---
title: "Closed Curve"
description: "檢查 Curve 是否形成封閉曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 240
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要判斷開放或封閉狀態的 Curve。"
outputs:
  - name: "Closed"
    type: "Boolean"
    description: "Curve 封閉時為 true，開放時為 false。"
---

## 使用方式

將曲線清單接入此元件，再用 Dispatch 或 Cull Pattern 依布林結果篩選可作為封閉輪廓的曲線。此元件回傳曲線的封閉狀態。

## 輸入限制

封閉狀態本身不代表曲線一定平面、無自交或可建立有效 Surface。

## 相關 Node

[Planar Curve](planar-curve.md)、[Boundary Surface](../surface/boundary-surface.md)、[Curve Self Intersection](../intersect/curve-self-intersection.md)。
