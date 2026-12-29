---
title: "Point In Mesh"
description: "判斷指定點是否位於封閉三角網格實體內。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 290
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "封閉的三角實體網格。"
  - name: "Point"
    type: "Point"
    description: "待判斷的位置，省略時使用世界原點。"
  - name: "Strict"
    type: "Boolean"
    description: "是否排除位於網格邊界上的點。"
    defaultValue: "true"
outputs:
  - name: "Inside"
    type: "Boolean"
    description: "點在網格實體內時為 true。"
---

## 使用方式

先以 Mesh Topology 確認 Mesh 為封閉且繞序一致的流形，再接入查詢點。可將 Inside 接入 Dispatch 來分類點。

Strict 開啟時，位於網格表面容差內的點判定為外部；關閉時可將邊界上的點包含在內。

## 輸入限制

輸入必須為可建立有效實體的封閉流形網格。開放或無效網格會造成運算失敗。

## 相關 Node

[Mesh Topology](mesh-topology.md)、[Point In BRep](../brep/point-in-brep.md)、[Dispatch](../list/dispatch.md)。
