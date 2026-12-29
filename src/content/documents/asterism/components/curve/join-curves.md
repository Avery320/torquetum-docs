---
title: "Join Curves"
description: "依曲線端點連接可接合的 Curve 群組，並保留所有未接合的曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 690
inputs:
  - name: "Curves"
    type: "Curve List"
    description: "待接合的 Curve List。"
  - name: "Preserve Direction"
    type: "Boolean"
    description: "Preserve Direction 的布林值。"
    defaultValue: "false"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "各獨立連通鏈所得 Curve 清單。"
---

## 使用方式

將共用端點的多條線段或圓弧接入 Curves，核心可視需要反轉個別曲線方向，接成一條連續曲線。若輸入有兩組彼此分離的曲線，會分別輸出各組結果。

Preserve Direction 設為 true 時僅接合方向相容的曲線，保留輸入曲線原本方向。

## 輸入限制

端點必須位於核心幾何容差內才會接合。已封閉的曲線或無法接續的項目各自保留。

## 相關 Node

[Combine Wires](combine-wires.md)、[Explode](explode.md)、[Closed Curve](closed-curve.md)。
