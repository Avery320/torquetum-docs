---
title: "Flip Surface UV"
description: "交換或反轉 Surface 的 U、V 參數方向，保存為可重建的曲面操作。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 180
inputs:
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面 BRep 可先解構並選定一張 Face。"
  - name: "Swap UV"
    type: "Boolean"
    description: "交換 U、V 參數方向。"
    defaultValue: "false"
  - name: "Reverse U"
    type: "Boolean"
    description: "反轉 U 參數方向。"
    defaultValue: "false"
  - name: "Reverse V"
    type: "Boolean"
    description: "反轉 V 參數方向。"
    defaultValue: "false"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "套用 UV 設定並保留外框與孔洞的 Surface。"
---

## 使用方式

接入 Surface，按需要設定交換與反轉。反轉以參數區間的中點為基準。結果支援 Preview 與 Bake。

後續 Iso Curve、Divide Surface 的方向、排列或法線可能受到影響。U、V 在翻轉後各自以 0 到 1 表示新軸的完整範圍。

## 相關 Node

[Surface Domain](surface-domain.md)、[Divide Surface](divide-surface.md)、[Iso Curve](iso-curve.md)。
