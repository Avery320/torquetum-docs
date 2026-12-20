---
title: "Iso Curve"
description: "依 U／V 模式與位置比例，取得裁切面內的精確等參數曲線。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 160
inputs:
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面 BRep 可先解構並選定一張 Face。"
  - name: "U Direction"
    type: "Boolean"
    description: "開啟時固定 U，關閉時固定 V。"
    defaultValue: "true"
  - name: "Parameter"
    type: "Number"
    description: "所選模式的正規化位置，必須介於 0 與 1。"
    defaultValue: "0.5"
outputs:
  - name: "Curve"
    type: "Curve List"
    description: "沿曲線方向排列的精確曲線片段。"
---

## 使用方式

接入 Surface，以 U Direction 切換固定的軸。Parameter 0、1 對應所選軸的參數範圍兩端，0.5 代表該參數範圍的中點。

曲線依 Face 的外框與孔洞裁切。穿過孔洞時會得到多段，只有相切點時會得到空清單。每段都可 Preview、Bake，並接續 Length、Divide Curve 等精確運算。

## 輸入限制

Parameter 必須為有限數。超出 [0, 1] 時取最近的端點。

## 相關 Node

[Surface Domain](surface-domain.md)、[Divide Surface](divide-surface.md)、[Length](../curve/curve-length.md)、[Divide Curve](../curve/divide-curve.md)。
