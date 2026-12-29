---
title: "Polar Array"
description: "以 Plane 原點與法線為中心軸，依總角度建立包含原件的極座標陣列。"
groupId: transform
group: Transform
groupOrder: 55
category: "Array"
order: 170
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要變換的正式幾何，可為 Point、Plane、Curve、Mesh、Surface、BRep、Cross Section 或 Geometry Group。"
  - name: "Plane"
    type: "Plane"
    description: "操作所用的局部座標平面。"
    defaultValue: "World XY"
  - name: "Count"
    type: "Number"
    description: "包含原件的總數，必須為正整數。"
    defaultValue: "6"
  - name: "Angle"
    type: "Number"
    description: "總角度，以度表示。"
    defaultValue: "360"
outputs:
  - name: "Geometry"
    type: "Geometry List"
    description: "依角度排列的幾何結果，包含 0 度原件。"
  - name: "Transforms"
    type: "Transform List"
    description: "與 Geometry 對應的旋轉矩陣。"
---

## 使用方式

第 i 項角度為 `Angle × i ÷ Count`，i 從 0 到 Count − 1。預設完整一圈不重複 360 度原件；部分角度同樣不包含終點，例如 Angle 90、Count 3，角度為 0、30、60 度。

結果可 Preview 與 Bake，不自動組成 Geometry Group。

## 輸入限制

Count 須正整數，Angle 須有限，可為負數或零。Count 1 只輸出原件，Angle 0 的所有項目重疊。

## 相關 Node

[Rotate](rotate.md)、[Linear Array](linear-array.md)、[Group](group.md)。
