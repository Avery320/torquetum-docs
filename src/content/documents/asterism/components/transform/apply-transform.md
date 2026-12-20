---
title: "Apply Transform"
description: "將一個正式仿射 Transform 套用到 Geometry，輸出變換後的幾何。"
groupId: transform
group: Transform
groupOrder: 55
category: "Matrix"
order: 130
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要變換的正式幾何，可為 Point、Plane、Curve、Mesh、Surface、BRep、Cross Section 或 Geometry Group。"
  - name: "Transform"
    type: "Transform"
    description: "含 16 個有限數值的正式仿射矩陣，必須可逆。"
    defaultValue: "單位矩陣（Identity）"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "套用矩陣後的正式幾何。"
---

## 使用方式

可將 Move、Rotate、Scale 等操作的 Transform 接入，對另一個 Geometry 套用相同變換。多筆幾何與矩陣採逐項配對，較短輸入重複最後一項。

結果可 Preview 與 Bake。Transform 未連線時使用單位矩陣，幾何保持原有位置與形狀。

## 輸入限制

矩陣使用專案的 4×4、16 數值仿射格式，不接受透視或不可逆變換；Panel 文字不是矩陣資料。正式 Curve／Surface／BRep 保留重建定義，不以顯示網格取代。

## 相關 Node

[Compound Transforms](compound-transforms.md)、[Inverse Transform](inverse-transform.md)。
