---
title: "Divide Length"
description: "從曲線起點依固定弧長間距取樣，回傳點、切向量及參數。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 180
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要取樣的有效 Curve。"
  - name: "Length"
    type: "Number"
    description: "相鄰取樣之間沿曲線的目標弧長，必須為正。"
    defaultValue: "0.1"
  - name: "Include End"
    type: "Boolean"
    description: "開啟時，在剩餘弧長不足一段的情況下亦加入終點。"
    defaultValue: "true"
outputs:
  - name: "Points"
    type: "Point List"
    description: "依弧長位置排列的分割點。"
  - name: "Tangents"
    type: "Vector List"
    description: "與每個 Point 對應的單位切向量。"
  - name: "Parameters"
    type: "Number List"
    description: "取樣點對應的 [0, 1] 正規化曲線參數。"
---

## 使用方式

例如 Curve 長度 2.5，Length = 1 時，會在弧長 0、1、2 處取樣。啟用 Include End 再加入弧長 2.5 的終點。因此最後一段可能較短。

## 輸入限制

Length 大於 0，分段數上限為 100,000，曲線需有有效正長度。封閉曲線若輸出終點，起終點可能重疊。

## 相關 Node

[Divide Curve](divide-curve.md)、[Divide Distance](divide-distance.md)、[Length Parameter](length-parameter.md)。
