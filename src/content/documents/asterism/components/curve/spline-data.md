---
title: "Spline Data"
description: "讀取原生曲線的 B-Spline 控制點、權重、節點與週期等資料。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 530
inputs:
  - name: "Curve"
    type: "Curve"
    description: "由 Bézier Curve 或 NURBS Curve 等控制點定義建立的正式 Curve。"
outputs:
  - name: "Points"
    type: "Point List"
    description: "依原曲線順序排列的控制點。"
  - name: "Weights"
    type: "Number List"
    description: "與控制點一一對應的權重。未給權重時皆為 1。"
  - name: "Distinct Knots"
    type: "Number List"
    description: "不重複的節點參數。"
  - name: "Multiplicities"
    type: "Number List"
    description: "各節點在完整序列中的重數。"
  - name: "Degree"
    type: "Number"
    description: "儲存的曲線階數。"
  - name: "Knot Vector"
    type: "Number List"
    description: "含重複節點的完整 Knot Vector。"
  - name: "Periodic"
    type: "Boolean"
    description: "週期性設定或判斷結果。"
  - name: "Control Polygon"
    type: "Curve"
    description: "用控制點依序連接的控制多邊形。"
---

## 使用方式

將可轉換成原生 spline 表示的曲線接入。Distinct Knots 與 Multiplicities 分別保存節點與重數，Knot Vector 提供完整展開序列。可將 Points、Degree、Periodic、Weights 與 Knot Vector 接到 NURBS Curve 重建。

## 輸入限制

需能取得有效 spline 表示的曲線；複合曲線轉換可能受原生曲線條件限制。

## 相關 Node

[Bézier Curve](bezier-curve.md)、[NURBS Curve](nurbs-curve.md)、[Curve Control Points](curve-control-points.md)。
