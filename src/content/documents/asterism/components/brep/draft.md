---
title: "Draft"
description: "在選定的面上加入相對於中性平面及拔模方向的斜度。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 230
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "待加工的原生 Surface 或 BRep。"
  - name: "Face Indices"
    type: "Number List"
    description: "來源的面索引清單，從 0 開始。"
  - name: "Pull Direction"
    type: "Vector"
    description: "指定拔模方向，省略時沿 Neutral Plane 法向。"
  - name: "Angle"
    type: "Number"
    description: "有號拔模角度，單位為度。"
    defaultValue: "5"
  - name: "Neutral Plane"
    type: "Plane"
    description: "保持交界位置的中性平面，省略時為 World XY。"
  - name: "Standard Side"
    type: "Boolean"
    description: "OCCT 拔模運算使用的標準側向旗標。"
    defaultValue: "true"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "完成拔模的幾何。"
  - name: "Topology History"
    type: "Value List"
    description: "來源與結果拓撲的生成、修改及刪除關係。"
---

## 使用方式

使用 BRep Topology 確認要拔模的側面索引。建立與基準面對齊的 Neutral Plane，設定 Pull Direction 及 Angle。正負角度及 Standard Side 可調整拔模方向與側向行為。

## 輸入限制

面索引須有效且不重複，至少一個面。拔模方向需為非零向量，Angle 非零且絕對值小於 90 度。所選面需適合拔模運算，避免與鄰接面產生無效交界。

## 相關 Node

[BRep Topology](brep-topology.md)、[Shell](shell.md)、[Construct Plane](../plane/construct-plane.md)。
