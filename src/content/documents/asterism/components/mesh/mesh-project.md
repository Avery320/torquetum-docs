---
title: "Mesh Project"
description: "將封閉實體 Mesh 正交投影到指定 Plane，輸出輪廓曲線與填充區域 Cross Section。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Cross Sections"
order: 140
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "要操作的正式 Triangle Mesh。"
  - name: "Plane"
    type: "Plane"
    description: "投影目標平面，投影方向沿其法線。"
    defaultValue: "World XY"
outputs:
  - name: "Contours"
    type: "Curve List"
    description: "位於目標 Plane 上的封閉 Polyline 邊界，包含外環與孔洞輪廓。"
  - name: "Cross Section"
    type: "Cross Section"
    description: "保留目標 Plane、平面內多邊形與填充規則的區域資料。"
---

## 使用方式

接入封閉實體網格，再接 XY Plane、XZ Plane、YZ Plane 或自訂 Plane。網格會投影到指定平面。

Contours 可接續 Curve 操作，並作為本節點的 Preview／Bake 幾何。Cross Section 保留填充區域與孔洞關係，不只是彼此無關的輪廓清單。

這是實體網格的投影外輪廓，不是把每個頂點直接壓平，也不同於輸出 Geometry 與 Transform 的通用 Project。Plane 原點與方位都可以自行決定。

## 輸入限制

所有輸入必須是封閉、定向一致、拓撲有效的 2-manifold Triangle Mesh；開放面、自交或退化網格可能回報錯誤。此節點不修補網格，也不會自動把 Surface／BRep 轉成 Mesh。

Mesh Plane 是開放面，不能作為此操作的有效封閉實體輸入。Mesh Slice 與分割節點目前位於 Intersect 分類，不屬於此投影操作。

## 相關 Node

[Mesh BRep](mesh-brep.md)、[Set Mesh](../parameter/set-mesh.md)、[Construct Plane](../plane/construct-plane.md)。
