---
title: "Curve Control Points"
description: "由原生 spline 表示讀取控制點、多邊形、權重與節點資料。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 660
inputs:
  - name: "Curve"
    type: "Curve"
    description: "具有可編輯控制點的來源曲線。"
outputs:
  - name: "Points"
    type: "Point List"
    description: "依原曲線控制點順序輸出的點清單。"
  - name: "Weights"
    type: "Number List"
    description: "依來源次序排列的權重。"
  - name: "Distinct Knots"
    type: "Number List"
    description: "原生 spline 的不重複節點參數。"
  - name: "Multiplicities"
    type: "Number List"
    description: "各不同節點在完整序列中的重數。"
  - name: "Degree"
    type: "Number"
    description: "曲線或曲面的次數。"
  - name: "Knot Vector"
    type: "Number List"
    description: "完整節點序列，包含重複節點。"
  - name: "Periodic"
    type: "Boolean"
    description: "週期性設定或判斷結果。"
  - name: "Control Polygon"
    type: "Curve"
    description: "依控制點順序建立的控制多邊形。"
---

## 使用方式

接入曲線後，可將 Points、Weights、Degree、Periodic 和 Knot Vector 接到 NURBS Curve；Control Polygon 顯示依序連接的控制點。此元件與 Spline Data 使用相同的原生讀取介面。

## 輸入限制

來源須能轉換為可讀取的 spline 表示。若使用 Set Curve Control Points 編輯來源，仍需符合該編輯操作對原曲線定義的限制。

## 相關 Node

[Set Curve Control Points](set-curve-control-points.md)、[NURBS Curve](nurbs-curve.md)、[Divide Curve](divide-curve.md)。
