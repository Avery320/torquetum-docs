---
title: "Extrude Solid"
description: "將封閉的平面 Curve 沿指定向量擠出為封閉實體。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 110
inputs:
  - name: "Profile"
    type: "Curve"
    description: "封閉、共面且有效的擠出輪廓。"
  - name: "Direction"
    type: "Vector"
    description: "擠出方向與長度，由向量的方向與大小決定。"
    defaultValue: "[0, 0, 1]"
outputs:
  - name: "BRep"
    type: "BRep"
    description: "包含側面與端面的實體。"
---

## 使用方式

將 Rectangle 或 Circle 接入 Profile，Direction 指定擠出的位移。例如沿 Z 方向擠出矩形即可建立箱形實體，結果可 Preview、Bake 或接到 Volume。

## 輸入限制

輪廓須封閉且位於同一平面，不可自交。Direction 必須為有限非零向量，且不可平行於輪廓所在平面。

## 相關 Node

[Extrude](../surface/extrude.md)、[Sweep Solid](sweep-solid.md)、[Volume](volume.md)。
