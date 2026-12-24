---
title: "Shatter"
description: "依一個或多個正規化曲線參數切分 Curve 並輸出全部片段。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 440
inputs:
  - name: "Curve"
    type: "Curve"
    description: "欲切分的 Curve。"
  - name: "Parameters"
    type: "Number List"
    description: "各切割位置的 [0, 1] 正規化參數清單。"
    defaultValue: "[0.5]"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "切割後的 Curve 片段，依曲線方向排列。"
---

## 使用方式

例如 Parameters = [0.25, 0.75]，會由這兩個內部位置分出三段。可搭配 Curve | Curve 的交點參數切分相交曲線。重複參數會合併，0 與 1 不另產生空段。

## 輸入限制

所有參數必須在 [0, 1] 內。空參數清單或只有兩端位置時保留原曲線。

## 相關 Node

[Sub Curve](sub-curve.md)、[Curve | Curve](../intersect/curve-curve.md)、[Explode](explode.md)。
