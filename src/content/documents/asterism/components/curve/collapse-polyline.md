---
title: "Polyline Collapse"
description: "折合小於距離容差的短折線邊，回傳移除頂點數。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 780
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Tolerance"
    type: "Number"
    description: "幾何容差，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-07"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
  - name: "Vertices Removed"
    type: "Number"
    description: "Vertices Removed 的數值。"
---

## 使用方式

將直線段 Curve 與 Tolerance 接入，合併過短的相鄰線段。結果保留足夠頂點維持開放或封閉曲線的形式，Vertices Removed 回報減少的點數。

## 輸入限制

來源須由直線段構成。
