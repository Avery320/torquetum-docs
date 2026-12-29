---
title: "Ruled Surface"
description: "以直線連接兩條截面曲線，形成直紋曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 160
inputs:
  - name: "Curve A"
    type: "Curve"
    description: "第一條截面曲線。"
  - name: "Curve B"
    type: "Curve"
    description: "第二條截面曲線。"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "在兩條曲線之間建立的直紋曲面清單。"
---

## 使用方式

將兩條對應曲線接入即可建立截面之間的直線過渡。若有多個截面或需要平滑曲面，可使用 Loft 的截面及平滑設定。

## 輸入限制

兩條曲線須具有有效且可相互連接的截面形狀。可使用 Reverse Curve 檢查與調整曲線方向，以避免截面扭轉。

## 相關 Node

[Loft](loft.md)、[Reverse Curve](../curve/reverse-curve.md)。
