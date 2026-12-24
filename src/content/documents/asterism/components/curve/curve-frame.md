---
title: "Curve Frame"
description: "以曲線一、二階導數，在指定參數位置建立曲率座標 Plane。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 350
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要操作的正式 Curve，支援 Line、Polyline、Circle 與可重建的 Curve 定義。"
  - name: "Parameter"
    type: "Number"
    description: "正規化曲線參數，範圍 [0, 1]。"
    defaultValue: "0.5"
outputs:
  - name: "Frame"
    type: "Plane"
    description: "原點位於曲線上、X 軸沿切線、Y 軸沿曲率方向的 Plane。"
---

## 使用方式

接入 Curve 與正規化 Parameter。X 軸使用單位切向量，Y 軸使用去除切線分量的二階導數方向，Normal 為 X、Y 的叉積。

曲率為零時使用確定的垂直方向作為 Y 軸；一階導數為零時無法建立。此節點採 Grasshopper-like 單點 Frame 契約，不是沿整條曲線平行傳輸或自動消除扭轉的演算法。

Frame 是正式 Plane，可 Preview、Bake 或連接後續 Plane 操作，不會建立機械手臂 Frame。

## 輸入限制

Parameter 必須為有限數。超出 [0, 1] 時取最近的端點。折點、不連續或退化位置可能無法求值。

## 相關 Node

[Divide Curve](divide-curve.md)、[Derivatives](derivatives.md)、[Horizontal Frame](horizontal-frame.md)。
