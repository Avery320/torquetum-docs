---
title: "Plane 3Pt"
description: "由三個不共線的 Point 建立 Plane，以第一點為原點，第二點決定 X 軸方向。"
groupId: plane
group: Plane
groupOrder: 45
category: "Create"
order: 60
inputs:
  - name: "Point 1"
    type: "Point"
    description: "Plane 原點。"
    defaultValue: "(0, 0, 0)"
  - name: "Point 2"
    type: "Point"
    description: "由 Point 1 指向此點的方向作為 X 軸。"
    defaultValue: "(0, 0, 0)"
  - name: "Point 3"
    type: "Point"
    description: "與前兩點共同決定 Plane 朝向。"
    defaultValue: "(0, 0, 0)"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "由三點建立的正交 Plane；退化三點不產生有效結果。"
---

## 使用方式

依序接入三個 Point。Normal 由 `(Point 2 − Point 1) × (Point 3 − Point 1)` 決定，Y 軸再依正交座標規則建立。第三點不必位於局部 Y 軸上。

結果支援 Preview 與 Bake。交換後兩個點會改變座標軸朝向。

## 輸入限制

三點重合或共線時不輸出 Plane；接近退化的軸也可能在 Plane 驗證時被拒絕。三個輸入的預設值都為原點，因此需要接入有效三點才有結果。

## 相關 Node

[Construct Plane](construct-plane.md)、[Normal From Three Points](../point/normal-from-three-points.md)、[Deconstruct Plane](deconstruct-plane.md)。
