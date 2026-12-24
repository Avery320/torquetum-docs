---
title: "Face Normals"
description: "逐一計算 Mesh 三角面的中心點與單位法向量，略過退化三角面。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 120
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "要操作的正式 Triangle Mesh。"
outputs:
  - name: "Centers"
    type: "Point List"
    description: "有效三角形三個頂點的算術平均位置。"
  - name: "Normals"
    type: "Vector List"
    description: "各有效三角面的單位法線，與 Centers 一一對應。"
---

## 使用方式

接入 Triangle Mesh，依三角形順序取得 Centers 與 Normals。法線方向由頂點繞序決定。每個三角形各有一個中心點，不會將同一網格格子的兩個三角面合併。

Centers 支援 Preview 與 Bake；Normals 是向量資料。這些是重新計算的面法線，不是網格保存的頂點法線。

## 輸入限制

不要求封閉實體，但面積退化或小於核心判斷門檻的三角形會被略過。兩個輸出長度保持一致，但可能少於原始三角形數；沒有輸出原始 Face Index 對照。

## 相關 Node

[Mesh Plane](mesh-plane.md)、[Deconstruct Triangle Mesh](deconstruct-triangle-mesh.md)、[Average Point](../point/average-point.md)。
