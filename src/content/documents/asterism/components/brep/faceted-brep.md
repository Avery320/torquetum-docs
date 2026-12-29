---
title: "Faceted BRep"
description: "將 Triangle Mesh 的有效三角面建立為平面 Face，再縫合成具折面的 BRep。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 120
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "來源 Triangle Mesh。"
outputs:
  - name: "BRep"
    type: "BRep"
    description: "由三角平面面片縫合的 BRep，不是還原的平滑曲面。"
---

## 使用方式

將網格接入，每個有效三角形轉成一個 Face，再使用核心縫合。輸出保留來源網格的折面形式，可 Preview、Bake 或以 Deconstruct BRep 讀取面片。

## 輸入限制

至少需要一個可建面的三角形；上游可能略過無法建面的退化三角形。這不是網格修補或反求 NURBS，不會恢復匯入模型原有的平滑曲面。

縫合不等於自動建立封閉 Solid，即使來源 Mesh 看似封閉，也不能據此保證 Volume 可用。縫合容差固定由目前核心整合設定，節點沒有額外控制項。

## 相關 Node

[Mesh 參數](../parameter/mesh.md)、[Deconstruct BRep](deconstruct-brep.md)、[Volume](volume.md)。
