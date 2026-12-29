---
title: "Construct Plane"
description: "使用原點、法向量與 X 軸參考方向建立正交 Plane。"
groupId: plane
group: Plane
groupOrder: 45
category: "Create"
order: 10
inputs:
  - name: "Origin"
    type: "Point"
    description: "Plane 原點。"
    defaultValue: "{\"kind\": \"point\", \"value\": [0, 0, 0]}"
  - name: "Normal"
    type: "Vector"
    description: "Plane 的 Z 軸方向，建立時會單位化。"
    defaultValue: "[0, 0, 1]"
  - name: "Direction"
    type: "Vector"
    description: "X 軸的參考方向，會投影至垂直於 Normal 的平面後單位化。"
    defaultValue: "[1, 0, 0]"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "包含原點、單位法向量與正交 X 軸的正式 Plane。"
---

## 使用方式

接入 Origin、Normal 與 Direction。Normal 決定 Z 軸，Direction 決定 X 軸朝向；兩者不必預先垂直，建立時會正交化。Y 軸由 `Normal × Direction` 決定。

各輸入採逐項配對，可用一個方向搭配多個原點建立多個 Plane。結果支援 Preview 與 Bake，可連接 Circle、Mesh Plane 等使用 Plane 的操作。

## 輸入限制

座標與向量分量必須有限。Normal 不可為零，Direction 不可與 Normal 平行或為零；接近退化、無法形成有效座標軸的資料也會被拒絕。

此節點建立幾何 Plane，不會在 Workspace 模型階層建立機械手臂 Frame。

## 相關 Node

[Plane 3Pt](plane-3pt.md)、[Deconstruct Plane](deconstruct-plane.md)、[Plane 參數](../parameter/plane.md)。
