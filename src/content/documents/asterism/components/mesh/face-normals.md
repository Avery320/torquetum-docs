---
title: "Face Normals"
description: "計算 Mesh 各邏輯面的面積加權中心點與單位法向量，支援三角面及四邊面。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 200
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "要操作的正式 Mesh，可包含邏輯四邊面。"
outputs:
  - name: "Centers"
    type: "Point List"
    description: "各有效邏輯面依面積加權的中心點。"
  - name: "Normals"
    type: "Vector List"
    description: "各有效邏輯面的單位法向量，與 Centers 一一對應。"
---

## 使用方式

接入 Mesh，依邏輯面順序取得 Centers 與 Normals。四邊面由其底層三角面的面積加權計算中心及法向。法向依面繞序及個別面法向反轉設定決定。

Centers 支援 Preview 與 Bake，Normals 可用於後續向量運算。面法向由面幾何計算。

## 輸入限制

開放 Mesh 亦可量測。零面積的邏輯面會被略過，因此兩組輸出長度相同，但可能少於原始邏輯面數。

## 相關 Node

[Mesh Plane](mesh-plane.md)、[Deconstruct Triangle Mesh](deconstruct-triangle-mesh.md)、[Average Point](../point/average-point.md)。
