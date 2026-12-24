---
title: "Curvature"
description: "在曲線參數處分析切線、法線、曲率半徑、曲率中心及撓率。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 260
inputs:
  - name: "Curve"
    type: "Curve"
    description: "被分析的 Curve。"
  - name: "Parameter"
    type: "Number"
    description: "指定分析位置的 [0, 1] 正規化參數。"
    defaultValue: "0.5"
outputs:
  - name: "Point"
    type: "Point"
    description: "曲線上的評估點。"
  - name: "Tangent"
    type: "Vector"
    description: "該位置沿曲線的切向量。"
  - name: "Normal"
    type: "Vector"
    description: "該位置的曲率法線方向。"
  - name: "Curvature (1/m)"
    type: "Number"
    description: "曲率，以 1/m 計算。"
  - name: "Radius"
    type: "Number"
    description: "曲率半徑，以 Project 長度單位顯示。直線位置無有限半徑。"
  - name: "Center"
    type: "Point"
    description: "與評估位置對應的曲率中心。"
  - name: "Torsion (1/m)"
    type: "Number"
    description: "曲線撓率，以 1/m 計算。"
---

## 使用方式

將多筆參數接入，取得曲線上各位置的曲率資料，可用於比較彎曲程度或分析加工運動。曲率越大，對應的局部曲率半徑越小。

## 輸入限制

Parameter 必須在 [0, 1] 內。幾何退化或微分無法定義的位置可能無法產生完整結果。

## 相關 Node

[Curvature Graph](curvature-graph.md)、[Derivatives](derivatives.md)、[Curve Kinks](curve-kinks.md)。
