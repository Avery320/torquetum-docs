---
title: "Fillet Edges"
description: "以固定半徑或各邊不同的半徑替 BRep 邊作圓角。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 280
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要操作的 Surface 或 BRep。索引須對應到此來源的拓樸。"
  - name: "Edge Indices"
    type: "Number List"
    description: "來源 Edge 的零起始索引清單，不可重複。"
  - name: "Radius"
    type: "Number"
    description: "共同圓角半徑，正值，使用專案長度單位。"
    defaultValue: "1"
  - name: "Edge Radii"
    type: "Number List"
    description: "選用。依 Edge Indices 順序提供各邊正值半徑。"
    defaultValue: "[]"
  - name: "Tangent Chain"
    type: "Boolean"
    description: "啟用時依切線條件擴充所選邊。"
    defaultValue: "false"
  - name: "Tangent Angle"
    type: "Number"
    description: "切線鏈所使用的角度容差，0 至 180 度。"
    defaultValue: "1"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "操作完成後的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "原本與結果拓樸間的生成、修改及刪除關係。"
---

## 使用方式

指定要圓角的來源邊與 Radius。若需處理一整段相切邊，啟用 Tangent Chain。若每條邊要用不同的半徑，將已確認的邊清單與 Edge Radii 一一對應。

## 輸入限制

半徑須大於 0。Edge Radii 必須與選取的邊數一致，且須關閉 Tangent Chain。可先用 Tangent Chain 節點取得完整邊鏈。

## 相關 Node

[BRep Topology](brep-topology.md)、[Variable Fillet](variable-fillet.md)、[Tangent Chain](tangent-chain.md)。
