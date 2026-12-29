---
title: "Three Planes"
description: "求得三個無限平面的共同交點。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 100
inputs:
  - name: "Plane A"
    type: "Plane"
    description: "第一個 Plane。"
  - name: "Plane B"
    type: "Plane"
    description: "第二個 Plane。"
  - name: "Plane C"
    type: "Plane"
    description: "第三個 Plane。"
outputs:
  - name: "Point"
    type: "Point"
    description: "三個平面的共同交點。"
  - name: "Hit"
    type: "Boolean"
    description: "存在唯一交點時為 true。"
---

## 使用方式

例如將 XY Plane、XZ Plane 及 YZ Plane 接入可取得世界原點。調整任一平面的位置後可取得新的共同交點，並透過 Hit 判斷結果。

## 輸入限制

三個平面需具有唯一的共同交點。平行、共面或三者共用一條交線時不會得到單一交點。

## 相關 Node

[Plane | Plane](plane-plane.md)、[Line | Plane](line-plane.md)、[Construct Plane](../plane/construct-plane.md)。
