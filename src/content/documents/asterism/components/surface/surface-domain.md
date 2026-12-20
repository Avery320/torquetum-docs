---
title: "Surface Domain"
description: "讀取 Surface 在 Asterism 使用的兩個正規化 UV 區間。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 100
inputs:
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面 BRep 可先解構並選定一張 Face。"
outputs:
  - name: "U Domain"
    type: "Interval"
    description: "U 參數區間 [0, 1]。"
  - name: "V Domain"
    type: "Interval"
    description: "V 參數區間 [0, 1]。"
---

## 使用方式

U、V 各自以 0 表示參數起點、1 表示終點。求值時，Geometry 核心會對應到該曲面的原生區間。Flip Surface UV 會影響對應的軸向，兩個輸出區間仍為 [0, 1]。

## 輸入限制

Domain 描述矩形參數包圍範圍。若需要裁切面內的結果，可用 Divide Surface 或 Iso Curve。

## 相關 Node

[Divide Surface](divide-surface.md)、[Iso Curve](iso-curve.md)、[Flip Surface UV](flip-surface-uv.md)、[Surface 參數](../parameter/surface.md)。
