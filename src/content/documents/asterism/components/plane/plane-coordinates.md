---
title: "Plane Coordinates"
description: "將 Point 換算為指定 Plane 的局部座標，並取得其在平面上的投影。"
groupId: plane
group: Plane
groupOrder: 45
category: "Get"
order: 120
inputs:
  - name: "Plane"
    type: "Plane"
    description: "作為 U、V、W 座標基準的 Plane。"
  - name: "Point"
    type: "Point"
    description: "要投影與換算的 Point，未連線時使用原點。"
    defaultValue: "(0, 0, 0)"
outputs:
  - name: "Point"
    type: "Point"
    description: "Point 沿 Plane 法線正交投影到平面上的世界位置。"
  - name: "U"
    type: "Number"
    description: "相對 Plane 原點的局部 X 距離。"
  - name: "V"
    type: "Number"
    description: "相對 Plane 原點的局部 Y 距離。"
  - name: "W"
    type: "Number"
    description: "沿 Plane 法線的有號離面距離。"
---

## 使用方式

輸入 World XY Plane 與 (2, 3, 4) 的點時，U、V、W 分別為 2、3、4，投影 Point 為 (2, 3, 0)。將 U、V、W 接回 Point Oriented 並使用相同的 Plane，可得到原來的位置。

## 輸入限制

局部距離依 Project 長度單位顯示。W 的正負對應 Plane 法線方向。

## 相關 Node

[Deconstruct Plane](deconstruct-plane.md)、[Point Oriented](../point/point-oriented.md)、[Plane Fit](plane-fit.md)。
