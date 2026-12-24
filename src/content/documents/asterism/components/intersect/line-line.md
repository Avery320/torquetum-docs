---
title: "Line | Line"
description: "計算兩條直線或直線段間的交點。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 50
inputs:
  - name: "Curve A"
    type: "Curve"
    description: "第一條 Line 幾何。"
  - name: "Curve B"
    type: "Curve"
    description: "第二條 Line 幾何。"
  - name: "Segments"
    type: "Boolean"
    description: "啟用時交點須位於兩條有限線段內，否則依其無限延伸直線求交點。"
    defaultValue: "true"
  - name: "Tolerance"
    type: "Number"
    description: "判定幾何相交的位置容差。"
    defaultValue: "1e-07"
outputs:
  - name: "Point"
    type: "Point"
    description: "判定得到的交點。"
  - name: "Hit"
    type: "Boolean"
    description: "找到交點時為 true。"
---

## 使用方式

例如接入兩條交叉的 Line，使用預設 Segments 可檢查線段是否真正相交。若想求延伸後的交點，可關閉 Segments。若需處理一般曲線或曲線重疊區段，使用 Curve | Curve。

## 輸入限制

輸入須為 Line，Tolerance 不小於 0。無單一有效交點時應依 Hit 判斷結果。

## 相關 Node

[Line | Plane](line-plane.md)、[Curve | Curve](curve-curve.md)、[Line 2Pt](../curve/line-2pt.md)。
