---
title: "Sub Curve"
description: "擷取 Curve 中指定正規化參數區間的連續子曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 450
inputs:
  - name: "Curve"
    type: "Curve"
    description: "欲擷取的原始 Curve。"
  - name: "Domain"
    type: "Interval"
    description: "遞增的正規化曲線 Domain，預設 [0, 1]。"
    defaultValue: "[0, 1]"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "該參數範圍的 Curve。"
---

## 使用方式

將 Construct Domain 設為 [0.2, 0.8] 後接入 Domain，擷取相應的中間區段。區間 [0, 1] 保留原曲線。

## 輸入限制

Domain 須滿足 0 ≤ 起始參數 < 終止參數 ≤ 1。若希望取得全部分段可使用 Shatter。

## 相關 Node

[Shatter](shatter.md)、[Length Domain](length-domain.md)、[Curve Domain](curve-domain.md)。
