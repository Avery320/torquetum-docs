---
title: "Field Section"
description: "在矩形截面上取樣向量場並建立帶色彩或向量線的分析幾何。"
groupId: vector
group: Vector
groupOrder: 50
category: "Field"
order: 240
inputs:
  - name: "Field"
    type: "Field"
    description: "可合併及求值的向量場資料。"
  - name: "Section Rectangle"
    type: "Curve"
    description: "Section Rectangle 的曲線。"
  - name: "Samples on Long Side"
    type: "Number"
    description: "Samples on Long Side 的數值，範圍 1 至 256。"
    defaultValue: "16"
  - name: "Display"
    type: "Select"
    description: "場取樣的視覺呈現方式。"
    defaultValue: "scalar"
    options: "Scalar / Direction / Perpendicular / Tensor。接線值依序為 scalar / direction / perpendicular / tensor。"
  - name: "Positive Color"
    type: "Color"
    description: "Positive Color 的色彩。"
    defaultValue: "#ffae46"
  - name: "Negative Color"
    type: "Color"
    description: "Negative Color 的色彩。"
    defaultValue: "#4786dc"
outputs:
  - name: "Section Mesh"
    type: "Mesh"
    description: "帶頂點色彩的截面 Mesh，Tensor 模式不產生 Mesh。"
  - name: "Vectors"
    type: "Curve List"
    description: "Tensor 模式的場向量線段。"
  - name: "Sample Points"
    type: "Point List"
    description: "Sample Points 的點清單。"
  - name: "Sample Vectors"
    type: "Vector List"
    description: "Sample Vectors 的向量清單。"
  - name: "Strengths"
    type: "Number List"
    description: "Strengths 的數值清單。"
---

## 使用方式

Section Rectangle 定義取樣平面與範圍。Scalar 依相對場強著色，Direction 依平面內方向著色，Perpendicular 依垂直分量著色，Tensor 則輸出向量線。Sample Points、Sample Vectors 及 Strengths 依取樣索引對應。

## 輸入限制

Section Rectangle 需為有效矩形，長側取樣數為 1 至 256。
