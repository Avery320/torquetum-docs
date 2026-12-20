---
title: "Sew Faces"
description: "沿相鄰邊界縫合兩個以上的面或曲面殼，並檢查開放邊。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 220
inputs:
  - name: "Faces or Shells"
    type: "Surface or BRep List"
    description: "至少兩個待縫合的 Surface 或 BRep 曲面殼。"
  - name: "Tolerance"
    type: "Number"
    description: "正值，判斷邊界接合的長度容差，使用專案長度單位。"
    defaultValue: "0.001"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "操作完成後的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "原本與結果拓樸間的生成、修改及刪除關係。"
  - name: "Closed"
    type: "Boolean"
    description: "表示縫合結果是否閉合。"
  - name: "Free Edge Indices"
    type: "Number List"
    description: "結果仍未接合的邊索引清單。"
---

## 使用方式

接入彼此相鄰的面，先使用預設 Tolerance 縫合。檢查 Closed 與 Free Edge Indices，並依結果補齊缺少的面或修整邊界。

## 輸入限制

容差須大於 0，且至少提供兩個可縫合的面或曲面殼。縫合完成仍可能存在開放邊。

## 相關 Node

[Boundary Patch](boundary-patch.md)、[BRep Topology](../brep/brep-topology.md)、[Thicken](thicken.md)。
