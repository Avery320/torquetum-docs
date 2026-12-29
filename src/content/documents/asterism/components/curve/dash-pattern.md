---
title: "Dash Pattern"
description: "依循環的實際線段、間隔長度將曲線分割為虛線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 770
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Dash and Gap Lengths"
    type: "Number List"
    description: "循環使用的線段與間隔長度清單，依 Project 長度單位。"
    defaultValue: "[0.1, 0.1]"
outputs:
  - name: "Dashes"
    type: "Curve List"
    description: "Dashes 的曲線清單。"
  - name: "Gaps"
    type: "Curve List"
    description: "Gaps 的曲線清單。"
---

## 使用方式

將 Curve 和 Dash and Gap Lengths 接入，例如 [0.1, 0.05] 表示每段 0.1、其後間隔 0.05。自曲線接縫或起點沿弧長依序分割，輸出 Dashes 及 Gaps。

## 輸入限制

圖樣須至少有一個正有限長度，極密集的分割受到資料量限制。
