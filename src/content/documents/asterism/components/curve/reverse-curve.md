---
title: "Reverse Curve"
description: "反轉 Curve 方向，亦可依 Guide Curve 自動判斷是否需要反轉。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 670
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要操作的正式 Curve，支援 Line、Polyline、Circle 與可重建的 Curve 定義。"
  - name: "Guide Curve"
    type: "Curve"
    description: "選填的方向參考曲線。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "方向反轉後的 Curve，Domain 端點仍維持遞增。"
  - name: "Flipped"
    type: "Boolean"
    description: "是否反轉了來源曲線方向。"
---

## 使用方式

單獨接入 Curve 時反轉方向。若接入 Guide Curve，先比較兩條曲線的方向，再依結果選擇反轉或保持原方向。Flipped 回傳是否執行反轉，曲線的原參數區間保留。

## 輸入限制

曲線須能建立有效的原生或參數化表示。封閉或週期曲線的接縫依來源表示處理。

## 相關 Node

[End Points](end-points.md)、[Divide Curve](divide-curve.md)、[Curve Domain](curve-domain.md)。
