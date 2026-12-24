---
title: "Evaluate Surface"
description: "在指定 UV 求出曲面上的點、法線、U 與 V 方向及局部平面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Analysis"
order: 360
inputs:
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面結果可先用 Deconstruct BRep 選出所需的面。"
  - name: "UV"
    type: "UV or Point"
    description: "可接入一筆正規化 [U, V] 或以 Point 的 X、Y 作為比例。接線時使用此輸入。"
  - name: "U Ratio"
    type: "Number"
    description: "U 方向的位置比例，範圍 [0, 1]。"
    defaultValue: "0.5"
  - name: "V Ratio"
    type: "Number"
    description: "V 方向的位置比例，範圍 [0, 1]。"
    defaultValue: "0.5"
outputs:
  - name: "Point"
    type: "Point"
    description: "對應 UV 的空間位置。"
  - name: "Normal"
    type: "Vector"
    description: "依 Face 朝向計算的單位法線。"
  - name: "U Direction"
    type: "Vector"
    description: "沿 U 正方向的單位切向量。"
  - name: "V Direction"
    type: "Vector"
    description: "沿 V 正方向的單位切向量。"
  - name: "Frame"
    type: "Plane"
    description: "原點在取樣點，X 軸沿 U 方向，法線採 Normal 的平面。"
---

## 使用方式

UV 未接線時直接填 U Ratio 與 V Ratio。小於 0 的值取 0，大於 1 的值取 1。也可接入 [Surface Closest Point](surface-closest-point.md) 或 [Divide Surface](divide-surface.md) 的 UV。

求值涵蓋底層曲面的矩形參數域，包含裁切範圍以外及孔洞內的 UV。球面極點等奇異位置可能缺少切向量或 Frame。
