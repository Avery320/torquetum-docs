---
title: "Torus"
description: "以 Plane 原點為中心、Normal 為環軸，建立完整 Torus BRep。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 50
inputs:
  - name: "Plane"
    type: "Plane"
    description: "實體所在的幾何座標平面。"
    defaultValue: "World XY"
  - name: "Major Radius"
    type: "Number"
    description: "環中心到管中心線的半徑。"
    defaultValue: "1 m"
  - name: "Minor Radius"
    type: "Number"
    description: "管本身的截面半徑。"
    defaultValue: "0.25 m"
outputs:
  - name: "BRep"
    type: "BRep"
    description: "完整圓環實體，保留正式 Torus 定義。"
---

## 使用方式

Major Radius 決定環的主半徑，Minor Radius 決定管厚。控制項依專案長度單位顯示；輸出支援 Preview、Bake 與 BRep 操作。

## 輸入限制

兩個半徑都必須有限且大於 0。節點不自動交換或修正半徑，核心仍可能拒絕無法建模的組合。沒有部分環角度設定。

## 相關 Node

[Volume](volume.md)、[Solid Difference](solid-difference.md)、[Mesh BRep](../mesh/mesh-brep.md)。
