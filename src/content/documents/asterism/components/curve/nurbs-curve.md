---
title: "NURBS Curve"
description: "由控制點、Degree、權重與 Knot Vector 建立 NURBS。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 150
inputs:
  - name: "Vertices"
    type: "Point List"
    description: "按控制多邊形順序排列的控制點；各分支分開建立。"
  - name: "Degree"
    type: "Number"
    description: "曲線次數，必須為正整數且小於控制點數。"
    defaultValue: "3"
  - name: "Periodic"
    type: "Boolean"
    description: "建立週期曲線，使控制多邊形在接縫處循環。"
    defaultValue: "false"
  - name: "Weights"
    type: "Number List"
    description: "選填，每個控制點一個正權重。"
  - name: "Knots"
    type: "Number List"
    description: "選填，含節點重數的完整 Knot Vector，須與控制點數及次數相容。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "保存控制點、Degree 與 Periodic 的正式曲線。"
  - name: "Length"
    type: "Number"
    description: "曲線長度，以專案長度單位輸出。"
  - name: "Domain"
    type: "Interval"
    description: "此 Curve 的參數區間，初始為 [0, 1]。"
---

## 使用方式

將控制點清單接入 Vertices。這些點定義控制多邊形，曲線通常不穿過每個控制點；這是控制點建構，不是 Interpolate。

預設 Degree 為 3，因此至少需要 4 個控制點。較少點數需明確降低 Degree，不會自動降階。Periodic 為 true 時使用週期建構，不需要為閉合另外重複第一個控制點。

結果保留可重建的曲線定義，支援 Preview、Bake 與後續精確曲線操作。

Weights 可指定每個控制點的正權重，未連接時使用非加權形式。Knots 可由 Knot Vector 提供完整節點序列，未提供時採核心預設節點。Degree 與 Periodic 必須和控制點數及節點序列相容。

## 輸入限制

接入 Plane 時以其原點作為控制點。Degree 必須小於控制點數，且控制點須能構成有效曲線。

## 相關 Node

[Construct Polyline](construct-polyline.md)、[Divide Curve](divide-curve.md)、[Derivatives](derivatives.md)。
