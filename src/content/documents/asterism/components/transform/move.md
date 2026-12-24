---
title: "Move"
description: "以 Motion 向量平移幾何，並輸出相同操作的 Transform。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 10
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要變換的正式幾何，可為 Point、Plane、Curve、Mesh、Surface、BRep、Cross Section 或 Geometry Group。"
  - name: "Motion"
    type: "Vector"
    description: "世界座標位移，分量使用內部公尺長度。"
    defaultValue: "[0, 0, 0]"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "套用變換後的幾何，來源資料不被修改。"
  - name: "Transform"
    type: "Transform"
    description: "可供 Apply Transform 重複使用的仿射矩陣。"
---

## 使用方式

Motion 為 `[1, 0, 0]` 時沿世界 X 移動 1 公尺。零向量保留原位置，不需要先單位化。多筆輸入依分支逐項配對。

使用 Vector XYZ 建立位移時，X、Y、Z 欄位依專案長度單位輸入。例如 mm 專案的 X = 1000 會產生 1 公尺的 X 軸位移向量。

Geometry 輸出可 Preview 與 Bake，Transform 是數值矩陣資料。變換只產生 Node 結果，不直接修改 Workspace 來源；Curve／Surface／BRep 會保留可重建的變換定義，型別細節可能改變，例如 Circle 轉為一般 Curve。

## 相關 Node

[Linear Array](linear-array.md)、[Apply Transform](apply-transform.md)、[Vector XYZ](../vector/vector-xyz.md)。
