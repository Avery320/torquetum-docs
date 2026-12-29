---
title: "Populate Geometry"
description: "沿曲線長度或曲面、BRep、Mesh 的表面分布可重現的取樣點。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 330
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Count"
    type: "Number"
    description: "項目數量，至少 0。"
    defaultValue: "10"
  - name: "Seed"
    type: "Number"
    description: "隨機序列的固定種子。"
    defaultValue: "1"
  - name: "Existing Points"
    type: "Point List"
    description: "Existing Points 的點清單。"
    defaultValue: "[]"
outputs:
  - name: "Population"
    type: "Point List"
    description: "Population 的點清單。"
---

## 使用方式

接入一個 Geometry 及 Count、Seed。曲線沿弧長取樣，表面按離散面積取樣；既有 Existing Points 可作為分布時的參考。相同來源及 Seed 可重現點集，輸出只包含新產生的點。

## 輸入限制

Count 非負，來源需有有效曲線長度或正表面面積。大量既有點與新點會受到計算規模限制。
