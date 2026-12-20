---
title: "Sphere"
description: "以 Plane 原點為球心，建立指定半徑的完整實體球。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 20
inputs:
  - name: "Plane"
    type: "Plane"
    description: "Plane 的原點或直接接入的 Point 決定球心。"
    defaultValue: "World XY"
  - name: "Radius"
    type: "Number"
    description: "有限且大於零的球半徑。"
    defaultValue: "1 m"
outputs:
  - name: "BRep"
    type: "BRep"
    description: "正式 Sphere BRep，可預覽、Bake 與接續實體操作。"
---

## 使用方式

Plane 提供球心位置；Radius 控制項依專案 m／cm／mm 換算顯示。輸出保留 Sphere 定義，並非只有顯示網格。

## 輸入限制

Radius 必須大於 0。沒有經緯角或部分球設定；此節點建立完整球體。

## 相關 Node

[Volume](volume.md)、[Deconstruct BRep](deconstruct-brep.md)、[Mesh BRep](../mesh/mesh-brep.md)。
