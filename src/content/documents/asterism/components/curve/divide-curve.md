---
title: "Divide Curve"
description: "依等弧長分割 Curve，輸出對應的點、單位切向量與曲線參數，可另加入折線頂點。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 170
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要操作的正式 Curve，支援 Line、Polyline、Circle 與可重建的 Curve 定義。"
  - name: "Count"
    type: "Number"
    description: "等長分段數，必須為正整數。"
    defaultValue: "10"
  - name: "Kinks"
    type: "Boolean"
    description: "額外加入 Polyline 或 Degree 1 控制點曲線的內部頂點位置。"
    defaultValue: "false"
outputs:
  - name: "Points"
    type: "Point List"
    description: "依曲線方向排列的分割點。"
  - name: "Tangents"
    type: "Vector List"
    description: "各分割點的單位切向量，與 Points 一一對應。"
  - name: "Parameters"
    type: "Number List"
    description: "各分割點的 [0, 1] 正規化曲線參數，與 Points 一一對應。"
---

## 使用方式

Count 設為 N，開放曲線輸出 N + 1 個點，包含兩端；封閉曲線輸出 N 個點，不重複接縫終點。不同長度的曲線各自等分，不以參數間距代替弧長間距。

Kinks 為 true 時，會將支援的折線頂點加入取樣位置並合併重複位置，因此點數可能超過上述數量，加入後相鄰點也不一定等距。Kinks 不涵蓋一般曲線的所有 C1 不連續點。

Parameters 可接入 Derivatives、Curve Frame 或 Horizontal Frame，對應的是曲線參數位置。Point On Curve 則使用總弧長比例。Points 支援 Preview 與 Bake。

## 輸入限制

Count 必須為至少 1 的整數。曲線需有有效正長度與可讀取的非零切向量；退化曲線或不連續位置可能被核心拒絕。

## 相關 Node

[Point On Curve](point-on-curve.md)、[Curve Frame](curve-frame.md)、[Horizontal Frame](horizontal-frame.md)、[Curve Domain](curve-domain.md)。
