---
title: "Reverse Curve"
description: "反轉通用 Curve 的方向，保留原本的參數區間與幾何形式。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 410
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要操作的正式 Curve，支援 Line、Polyline、Circle 與可重建的 Curve 定義。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "方向反轉後的 Curve，Domain 端點仍維持遞增。"
---

## 使用方式

Line 交換起終點；Polyline 反轉點順序並保留 Closed；Circle 反轉平面法線；其他 Curve 反轉其控制點或保存反轉定義。輸出可 Preview 與 Bake。

反轉會影響後續起終點、取樣順序與切線方向。封閉或週期曲線不額外保證固定原接縫；幾何形狀不因此切開。

## 輸入限制

Domain 保留原區間，不會改成遞減區間。這是方向反轉，不是 Mirror，也不會修補無效曲線。

## 相關 Node

[End Points](end-points.md)、[Divide Curve](divide-curve.md)、[Curve Domain](curve-domain.md)。
