---
title: "Knot Vector"
description: "依控制點數、曲線次數及週期設定建立完整的均勻 Knot Vector。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 80
inputs:
  - name: "Pole Count"
    type: "Number"
    description: "NURBS 控制點的數量。"
    defaultValue: "4"
  - name: "Degree"
    type: "Number"
    description: "曲線或曲面的次數，至少 1。"
    defaultValue: "3"
  - name: "Periodic"
    type: "Boolean"
    description: "週期性設定或判斷結果。"
    defaultValue: "false"
outputs:
  - name: "Knots"
    type: "Number List"
    description: "含重複節點的完整 Knot Vector。"
---

## 使用方式

先決定 NURBS 的控制點數與 Degree，再將 Knots 接到 NURBS Curve。非週期模式產生兩端夾持的均勻節點序列，週期模式產生相應的週期節點序列。

## 輸入限制

控制點數至多 100,000，Degree 為 1 至 25 且小於 Pole Count；週期模式至少三個控制點。
