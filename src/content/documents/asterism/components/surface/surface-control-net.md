---
title: "Surface Control Net"
description: "取得單一 B-spline 曲面的控制點網格。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 170
inputs:
  - name: "Surface"
    type: "Surface"
    description: "具有 B-spline 控制網格的單一曲面。"
outputs:
  - name: "Control Points"
    type: "Point Tree"
    description: "控制點 Data Tree，每個 U 索引形成一個分支，分支內依 V 索引排列。"
---

## 使用方式

將 Surface 接入，透過 Point 或 Tree 節點檢視 U、V 控制網格。可以取得特定分支與點，調整後以對應索引接入 Set Surface Control Point。控制點位置不一定在曲面上。

## 輸入限制

目前須為具有 B-spline 定義的單一曲面。若需要取得曲面上取樣的點，請使用 Divide Surface。

## 相關 Node

[Set Surface Control Point](set-surface-control-point.md)、[Divide Surface](divide-surface.md)。
