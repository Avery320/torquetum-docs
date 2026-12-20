---
title: "Mesh Slice"
description: "以單一世界 Z 高度切割封閉 Mesh，輸出封閉輪廓與 Cross Section 區域。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 10
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "有效、封閉且定向一致的 Triangle Mesh 實體。"
  - name: "Height"
    type: "Number"
    description: "世界 Z 座標的切片高度，必須非負且有限。"
    defaultValue: "0.5 m"
outputs:
  - name: "Contours"
    type: "Curve List"
    description: "位於該高度 World XY 平面上的封閉 Polyline。"
  - name: "Cross Section"
    type: "Cross Section"
    description: "保留輪廓、孔洞、填充規則與切片 Plane 的正式平面區域。"
---

## 使用方式

Height 是絕對世界 Z 高度，不是每層間距；一次只取一層。Contours 可接 Curve 操作，並作為本節點的 Preview／Bake 幾何。

## 輸入限制

只支援有效封閉、定向一致的 2-manifold Triangle Mesh。開放平面網格或退化／非流形資料可能被核心拒絕，不自動修補，也不會偷偷轉換 Surface 或 BRep。 此 Node 沒有任意 Plane 輸入，Height 也不接受負值；不能按 Split Mesh By Plane 的自訂平面操作方式解讀。

切片未相交時可得到空輪廓與空區域，不會產生替代幾何。這是網格切片，不是精確 BRep Section。

## 相關 Node

[Mesh BRep](../mesh/mesh-brep.md)、[Mesh Project](../mesh/mesh-project.md)、[Surface Slice](brep-slice.md)。
