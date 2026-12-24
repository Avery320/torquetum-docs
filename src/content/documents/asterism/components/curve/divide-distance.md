---
title: "Divide Distance"
description: "以相鄰取樣點的直線距離在 Curve 上逐次取樣。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 190
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要取樣的正式 Curve。"
  - name: "Distance"
    type: "Number"
    description: "相鄰取樣點的目標空間直線距離。"
    defaultValue: "0.1"
  - name: "Include End"
    type: "Boolean"
    description: "沿曲線無法再找到符合目標距離的下一點時，是否額外加入終點。"
    defaultValue: "false"
outputs:
  - name: "Points"
    type: "Point List"
    description: "沿曲線方向排列的取樣點。"
  - name: "Tangents"
    type: "Vector List"
    description: "每個取樣位置的單位切向量。"
  - name: "Parameters"
    type: "Number List"
    description: "取樣點的 [0, 1] 正規化曲線參數。"
---

## 使用方式

在曲線起點建立第一個點，再向前尋找與前一個點距離等於 Distance 的位置。可用於配置固定點間距的元件或加工定位。使用 Include End 時，最後一段可能與指定距離不同。

## 輸入限制

Distance 必須為正值。曲線無下一個符合距離的交點時停止。取樣數受 100,000 分段限制。

## 相關 Node

[Divide Length](divide-length.md)、[Divide Curve](divide-curve.md)、[Point Distances](../point/point-distances.md)。
