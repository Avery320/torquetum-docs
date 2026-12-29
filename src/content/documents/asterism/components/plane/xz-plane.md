---
title: "XZ Plane"
description: "在指定原點建立與世界 X、Z 軸對齊的 Plane，保持固定世界軸方向。"
groupId: plane
group: Plane
groupOrder: 45
category: "Create"
order: 30
inputs:
  - name: "Origin"
    type: "Point"
    description: "建立 Plane 的位置；未連線時使用世界原點。"
    defaultValue: "{\"kind\": \"point\", \"value\": [0, 0, 0]}"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "位於指定原點，且與XZ Plane 對齊的正式 Plane。"
---

## 使用方式

接入 Origin 可平移 Plane，但不改變軸向。可接入 Point List，逐點建立 Plane；結果支援 Preview 與 Bake。

局部 X 軸為 `[1, 0, 0]`，局部 Y 軸為 `[0, 0, 1]`，Normal 為 `[0, -1, 0]`。需要任意方向時，改用 Construct Plane 或 Plane 3Pt。

## 輸入限制

Origin 接受 Point 或 Plane 的原點。輸出的軸向採世界 XZ。

## 相關 Node

[Construct Plane](construct-plane.md)、[Flip Plane](flip-plane.md)、[Deconstruct Plane](deconstruct-plane.md)。
