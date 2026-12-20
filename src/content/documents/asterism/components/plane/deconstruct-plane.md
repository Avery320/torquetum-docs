---
title: "Deconstruct Plane"
description: "取出 Plane 的 Origin、Normal 與 Direction，分別作為點與向量使用。"
groupId: plane
group: Plane
groupOrder: 45
category: "Get"
order: 70
inputs:
  - name: "Plane"
    type: "Plane"
    description: "要拆解的正式 Plane；未連線時各輸出皆無資料。"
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
---

## 使用方式

將 Plane 接入，Origin 可接到點操作，Normal 與 Direction 可接到向量或方向輸入。

此節點沒有獨立的 Y 軸輸出；需要時以 `Normal × Direction` 取得。Origin 支援幾何 Preview 與 Bake，兩個向量不是可 Bake 的幾何。

## 輸入限制

只讀取現有 Plane，不會將機械手臂 Frame、Mesh 或 Surface 自動轉為 Plane，也不會重新選取 Workspace 的工作平面。

## 相關 Node

[Construct Plane](construct-plane.md)、[Flip Plane](flip-plane.md)、[Set Plane](../parameter/set-plane.md)。
