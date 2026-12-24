---
title: "Plane | Plane"
description: "取得兩個無限平面相交所形成的直線。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 70
inputs:
  - name: "Plane A"
    type: "Plane"
    description: "第一個 Plane。"
  - name: "Plane B"
    type: "Plane"
    description: "第二個 Plane。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "以交線上的一點與其單位方向建立的 Line。"
---

## 使用方式

接入兩個非平行平面即可取得交線。輸出以內部一公尺長度的 Line 表示方向，可接入 Line | Plane 並關閉 Segment，以取得交線與第三個平面的交點。

## 輸入限制

兩平面須具有不同的法向方向。平行或共面的情況沒有唯一交線，Curve 為空。

## 相關 Node

[Three Planes](three-planes.md)、[Line | Plane](line-plane.md)。
