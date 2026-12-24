---
title: "Untrim Surface"
description: "取出原曲面底層的完整有界 UV 參數區域，移除原有裁切。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 240
inputs:
  - name: "Surface"
    type: "Surface"
    description: "具有有效底層參數範圍的單一曲面。"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "由完整 UV 參數矩形取得的曲面清單。"
---

## 使用方式

接入已裁切曲面，取得其底層參數範圍的矩形曲面。若只需要某一部分且想移除原裁切，可使用 Isotrim 並關閉 Keep Trim。

## 輸入限制

來源需具備可建立完整有界曲面的有效參數範圍，無法取得有限有效底層曲面時可能失敗。

## 相關 Node

[Isotrim](isotrim.md)、[Trim Surface](trim-surface.md)、[Surface Domain](surface-domain.md)。
