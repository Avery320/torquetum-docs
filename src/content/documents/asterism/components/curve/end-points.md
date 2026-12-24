---
title: "End Points"
description: "讀取通用 Curve 的起點與終點，不限於 Line。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 160
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要操作的正式 Curve，支援 Line、Polyline、Circle 與可重建的 Curve 定義。"
outputs:
  - name: "Start"
    type: "Point"
    description: "依曲線目前方向取得的起點。"
  - name: "End"
    type: "Point"
    description: "依曲線目前方向取得的終點。"
---

## 使用方式

接入 Line、Polyline、Circle 或其他正式 Curve。起終點由曲線核心讀取；兩個輸出皆可 Preview 與 Bake。

封閉曲線的起終點位於同一接縫位置，不代表曲線已打開。Reverse Curve 會影響方向與起終點的對應。

## 輸入限制

需要有效、可重建的 Curve。不會由 Mesh 或整個 BRep 自動抽取邊線，也不是把 Curve 解構為所有控制點或分段。

## 相關 Node

[Line 2Pt](line-2pt.md)、[Reverse Curve](reverse-curve.md)、[Divide Curve](divide-curve.md)。
