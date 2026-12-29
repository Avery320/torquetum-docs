---
title: "Connect Curves"
description: "依指定的連續性將一系列曲線連成完整路徑。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 920
inputs:
  - name: "Curves"
    type: "Curve List"
    description: "曲線清單。"
  - name: "Continuity"
    type: "Select"
    description: "Continuity 的文字。"
    defaultValue: "tangent"
    options: "position / tangent / curvature。"
  - name: "Closed"
    type: "Boolean"
    description: "封閉狀態或封閉選項。"
    defaultValue: "false"
  - name: "Bulge"
    type: "Number"
    description: "Bulge 的數值，至少 0。"
    defaultValue: "1"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
---

## 使用方式

將依序排列的 Curves 接入，Continuity 選 position、tangent 或 curvature；需要閉合時開啟 Closed。端點間若有間距，會建立相應的連接曲線，Bulge 控制平滑銜接幅度。

## 輸入限制

輸入至少一條有效曲線，Bulge 須為正數。
