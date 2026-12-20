---
title: "Construct Polyline"
description: "依 Point List 的順序建立 Polyline，Closed 控制是否連接首尾。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 30
inputs:
  - name: "Points"
    type: "Point List"
    description: "依連接順序排列的點；每個 Data Tree 分支分開建立。"
  - name: "Closed"
    type: "Boolean"
    description: "連接最後一點與第一點，形成封閉折線。"
    defaultValue: "false"
outputs:
  - name: "Polyline"
    type: "Curve"
    description: "保留 Polyline 型別的折線，可接續通用 Curve 操作。"
---

## 使用方式

將點清單接入 Points。Closed 為 false 時依序連接相鄰點；為 true 時另連接首尾。結果支援 Preview 與 Bake。

初始 Domain 為 `[0, N − 1]`，Closed 為 true 時為 `[0, N]`，N 是輸入點數。這是參數區間，不是實際長度。

## 輸入限制

開放折線至少需要 2 點，封閉折線至少需要 3 點。此節點不排序、不移除重複點，也不修補自交；重複或退化線段可能使後續運算失敗。閉合時不需要另外重複第一點。

## 相關 Node

[Remove Consecutive Point Duplicates](../point/remove-consecutive-point-duplicates.md)、[Divide Curve](divide-curve.md)、[End Points](end-points.md)。
