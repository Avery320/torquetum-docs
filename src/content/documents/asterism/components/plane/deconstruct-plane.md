---
title: "Deconstruct Plane"
description: "取出 Plane 的 Origin、Normal、Direction 與 Y Axis，分別作為點或向量使用。"
groupId: plane
group: Plane
groupOrder: 45
category: "Get"
order: 110
inputs:
  - name: "Plane"
    type: "Plane"
    description: "要拆解的正式 Plane。"
outputs:
  - name: "Origin"
    type: "Point"
    description: "Plane 的原點位置。"
  - name: "Normal"
    type: "Vector"
    description: "Plane 的局部 Z 軸單位向量。"
  - name: "Direction"
    type: "Vector"
    description: "Plane 的局部 X 軸單位向量。"
  - name: "Y Axis"
    type: "Vector"
    description: "依 Normal 與 Direction 得到的局部 Y 軸單位向量。"
---

## 使用方式

將 Plane 接入，Origin 可接到點操作，三個軸向量可接到方向輸入。Origin 支援幾何 Preview 與 Bake，三個向量可作為後續方向資料。

## 輸入限制

輸入需為有效 Plane。無法自動將任意 Mesh 或 Surface 當作 Plane，需要擬合時使用 Plane Fit。

## 相關 Node

[Construct Plane](construct-plane.md)、[Flip Plane](flip-plane.md)、[Plane Coordinates](plane-coordinates.md)。
