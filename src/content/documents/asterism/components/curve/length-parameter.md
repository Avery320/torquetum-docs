---
title: "Length Parameter"
description: "量測從 Curve 起點至指定正規化參數位置的弧長。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 230
inputs:
  - name: "Curve"
    type: "Curve"
    description: "被量測的 Curve。"
  - name: "Parameter"
    type: "Number"
    description: "由起點 0 到終點 1 的曲線參數。"
    defaultValue: "0.5"
outputs:
  - name: "Length"
    type: "Number"
    description: "從起點到對應參數位置的弧長。"
---

## 使用方式

Parameter 設為 0 得到 0，設為 1 得到全長。可將 Curve Closest Point 或 Divide Curve 的曲線參數接入，以確認取樣點沿曲線的累積行進距離。

## 輸入限制

Parameter 必須介於 0 與 1，輸出依 Project 長度單位。

## 相關 Node

[Length Domain](length-domain.md)、[Length](curve-length.md)、[Curve Closest Point](curve-closest-point.md)。
