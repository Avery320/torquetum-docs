---
title: "Interpolate Curve"
description: "穿過指定點列進行插值，支援曲線次數、參數間距及切線約束。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 170
inputs:
  - name: "Points"
    type: "Point List"
    description: "曲線依序經過的點，每個分支分開建立。"
  - name: "Periodic"
    type: "Boolean"
    description: "啟用時建立週期封閉曲線。"
    defaultValue: "false"
  - name: "Degree"
    type: "Number"
    description: "曲線或曲面的次數，範圍 1 至 25。"
    defaultValue: "3"
  - name: "Knot Spacing"
    type: "Select"
    description: "插值節點的參數間距分布方式。"
    defaultValue: "chordLength"
    options: "Chord length / Uniform / Centripetal。接線值依序為 chordLength / uniform / centripetal。"
  - name: "Start Tangent"
    type: "Vector"
    description: "Start Tangent 的向量。"
  - name: "End Tangent"
    type: "Vector"
    description: "End Tangent 的向量。"
  - name: "Tangents"
    type: "Vector List"
    description: "選填，對應各插值點的切線向量。"
  - name: "Tangent Blend"
    type: "Number"
    description: "切線約束的混合比例，0 至 1。"
    defaultValue: "1"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "通過輸入點的插值曲線。"
  - name: "Length"
    type: "Number"
    description: "長度，使用 Project 長度單位。"
  - name: "Domain"
    type: "Interval"
    description: "參數區間。"
---

## 使用方式

依路徑順序接入 Points。選擇 Degree 及 Knot Spacing（Chord length、Uniform、Centripetal），可提供首尾切線或每點 Tangents。Tangent Blend 控制指定方向的影響，0 忽略切線約束，1 使用指定切線。Periodic 建立週期曲線，輸出包含長度與 Domain。

## 輸入限制

開放曲線至少兩點，週期至少三點，避免相鄰重複點。若提供 Tangents 清單，數量須等於插值點數，Start/End Tangent 可個別覆蓋端點方向。

## 相關 Node

[NURBS Curve](nurbs-curve.md)、[Construct Polyline](construct-polyline.md)、[Divide Curve](divide-curve.md)。
