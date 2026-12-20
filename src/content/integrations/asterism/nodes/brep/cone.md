---
title: "Cone"
description: "以 Plane 原點為底面中心，沿 Normal 建立實體圓錐。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 40
inputs:
  - name: "Plane"
    type: "Plane"
    description: "實體所在的幾何座標平面。"
    defaultValue: "World XY"
  - name: "Radius"
    type: "Number"
    description: "底面半徑，必須大於零。"
    defaultValue: "1 m"
  - name: "Height"
    type: "Number"
    description: "沿 Plane 法線的高度，必須大於零。"
    defaultValue: "1 m"
outputs:
  - name: "BRep"
    type: "BRep"
    description: "完整實體圓錐，保留正式幾何定義。"
---

## 使用方式

Plane 原點是底面中心，錐頂位於正 Normal 方向的 Height 處，不以 Plane 原點作為高度中點。半徑與高度控制項依專案長度單位顯示，結果支援 Preview 與 Bake。

## 輸入限制

Radius、Height 都必須有限且大於 0。需要往相反方向建立時，可先反轉 Plane。錐頂半徑固定為 0，沒有截頭圓錐的第二半徑設定。

## 相關 Node

[Flip Plane](../plane/flip-plane.md)、[Volume](volume.md)、[Deconstruct BRep](deconstruct-brep.md)。
