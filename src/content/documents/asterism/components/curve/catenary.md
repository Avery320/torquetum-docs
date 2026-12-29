---
title: "Catenary"
description: "以兩端支撐點、分段長度及線密度建立懸鏈曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 140
inputs:
  - name: "Start"
    type: "Point"
    description: "起始位置或數值。"
  - name: "End"
    type: "Point"
    description: "結束位置或數值。"
  - name: "Segment Lengths"
    type: "Number List"
    description: "Segment Lengths 的數值清單，使用 Project 長度單位。"
  - name: "Weight per Length"
    type: "Number List"
    description: "每單位長度的相對重量，可共用一筆或每段一筆。"
  - name: "Gravity"
    type: "Vector"
    description: "重力作用方向，未接線時採世界負 Z。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
  - name: "Segments"
    type: "Curve List"
    description: "Segments 的曲線清單。"
---

## 使用方式

設定 Start、End 和各段 Segment Lengths，元件依重力向量及 Weight per Length 求得下垂曲線，並輸出對應分段。未指定線密度時各段使用相同的 1，重力預設向下。

## 輸入限制

各段長度與線密度須為正數。提供一個共用線密度或每段各一個，總長度不得小於支撐點距離，重力向量不能為零。
