---
title: "Curve Control Points"
description: "取得 Line、Polyline 或控制點建構 NURBS 的可編輯控制點。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 230
inputs:
  - name: "Curve"
    type: "Curve"
    description: "具有可編輯控制點的來源曲線。"
outputs:
  - name: "Points"
    type: "Point List"
    description: "依原曲線控制點順序輸出的點清單。"
---

## 使用方式

Line 輸出起點與終點，Polyline 輸出原有的頂點，控制點建構的 NURBS 輸出其控制多邊形。封閉 Polyline 保留原本的頂點數量。

可將輸出的點接入變換節點，再接到 Set Curve Control Points 重建曲線。

## 輸入限制

Circle、Arc、Ellipse、插值曲線及其他沒有可編輯控制點定義的曲線不適用。需要沿一般曲線取樣時，可使用 Divide Curve。

## 相關 Node

[Set Curve Control Points](set-curve-control-points.md)、[NURBS Curve](nurbs-curve.md)、[Divide Curve](divide-curve.md)。
