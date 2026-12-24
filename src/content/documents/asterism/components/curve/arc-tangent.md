---
title: "Arc Tangent"
description: "由起點、終點及起始切向量決定圓弧。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 120
inputs:
  - name: "Start"
    type: "Point"
    description: "圓弧起點。"
  - name: "End"
    type: "Point"
    description: "圓弧終點。"
  - name: "Tangent"
    type: "Vector"
    description: "起點的切線方向。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "符合起始切線條件的 Arc Curve。"
---

## 使用方式

建立兩個 Point，並接入一個 Vector 作為起點切線。例如從 (0, 0, 0) 到 (1, 1, 0)，使用局部 X 方向可形成具有指定起始切線的圓弧。

## 輸入限制

起終點及切向量需構成可解的圓弧。重合端點、零向量或無法決定圓弧的配置會失敗。

## 相關 Node

[Arc 3Pt](arc-3pt.md)、[Arc Angles](arc-angles.md)、[Curve Frame](curve-frame.md)。
