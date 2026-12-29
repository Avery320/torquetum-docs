---
title: "Curve | Curve"
description: "取得兩條原生曲線的交點、曲線參數及重疊事件。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 110
inputs:
  - name: "Curve A"
    type: "Curve"
    description: "第一條曲線。"
  - name: "Curve B"
    type: "Curve"
    description: "第二條曲線。"
  - name: "Tolerance"
    type: "Number"
    description: "交點及重疊判定的幾何容差。"
    defaultValue: "1e-07"
  - name: "Extend Line B"
    type: "Boolean"
    description: "是否延伸第二條直線進行交點查詢。"
    defaultValue: "false"
outputs:
  - name: "Points"
    type: "Point List"
    description: "交點及重疊區段端點的集合。"
  - name: "t A"
    type: "Number List"
    description: "各事件在 Curve A 的正規化參數。"
  - name: "t B"
    type: "Number List"
    description: "各事件在 Curve B 的正規化參數。"
  - name: "Overlap"
    type: "Boolean List"
    description: "各事件是否來自曲線重疊。"
---

## 使用方式

將兩條曲線接入，利用同一索引對應 Points、t A、t B 與 Overlap。可將取得的正規化參數用於後續 Shatter。重疊部分由區段端點表示，Overlap 為 true。

Extend Line B 開啟時允許將第二條直線作延伸相交查詢，適用於原始有限線段未接觸的情況。

## 輸入限制

輸入需為有效曲線，Tolerance 不小於 0。所有事件輸出依對應位置配對，沒有交點時輸出空清單。

## 相關 Node

[Multiple Curves](multiple-curves.md)、[Curve Self Intersection](curve-self-intersection.md)、[Shatter](../curve/shatter.md)。
