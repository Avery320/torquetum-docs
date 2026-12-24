---
title: "Spline Data"
description: "讀取由控制點建立的 Curve 所保存的控制點、權重、階數及已知 Bézier 節點資料。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 300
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
  - name: "Bézier Knots"
    type: "Number List"
    description: "對已知非週期 Bézier 形式，輸出正規化節點 [0, 1]。"
  - name: "Multiplicities"
    type: "Number List"
    description: "與 Bézier 節點對應的重數。"
  - name: "Degree"
    type: "Number"
    description: "儲存的曲線階數。"
---

## 使用方式

從一條四控制點的三次 Bézier Curve 讀取資料，可得到 Degree = 3、Knots = [0, 1] 與 Multiplicities = [4, 4]。一般控制點 B-spline 仍可取得控制點、權重及階數，節點與重數清單在未保存其定義時為空。

## 輸入限制

目前僅支援仍具可讀控制點定義的 Curve，例如參數化控制點曲線及其變換結果。由其他原生形狀取得的曲線不一定保存可用的控制網資料。

## 相關 Node

[Bézier Curve](bezier-curve.md)、[NURBS Curve](nurbs-curve.md)、[Curve Control Points](curve-control-points.md)。
