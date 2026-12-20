---
title: "Fillet Edge"
description: "依 Blend 選擇圓角或倒角，使用共同或個別尺寸處理 BRep 邊。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 230
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要操作的 Surface 或 BRep。索引須對應到此來源的拓樸。"
  - name: "Blend"
    type: "Text"
    description: "Fillet 建立圓角，Chamfer 建立倒角面。"
    defaultValue: "Fillet"
    options: "Fillet / Chamfer。接線值為 fillet / chamfer。"
  - name: "Edge Indices"
    type: "Number List"
    description: "來源 Edge 的零起始索引清單，不可重複。"
  - name: "Radius / Distance"
    type: "Number"
    description: "共同尺寸，Fillet 使用圓角半徑，Chamfer 使用倒角距離。須為正值，使用專案長度單位。"
    defaultValue: "1"
  - name: "Edge Radii / Distances"
    type: "Number List"
    description: "選用。依 Edge Indices 順序提供各邊正值半徑或倒角距離。"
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

指定來源 BRep 與要處理的邊索引。選擇 Blend 為 Fillet 建立圓角，或選擇 Chamfer 建立倒角，再設定 Radius / Distance。例如尺寸為 1 時，Fillet 使用半徑 1，Chamfer 使用倒角距離 1。

若需處理一整段相切邊，啟用 Tangent Chain。若每條邊要用不同尺寸，將已確認的邊清單與 Edge Radii / Distances 一一對應。

## 輸入限制

半徑及倒角距離皆須大於 0。使用個別尺寸清單時，其數量須和 Edge Indices 一致，並關閉 Tangent Chain。可用 BRep Topology 查詢邊與相鄰面的關係，再指定要套用個別尺寸的邊。

## 與 Modeling 的對應

Fillet Edge 與 Modeling 的 Fillet Edges、Chamfer Edges 共用 Geometry 的固定尺寸邊編輯運算。需要手動建立沿同一條邊變化的圓角半徑時，可在 Modeling 使用 Variable Fillet。

既有 Fillet Edges 節點沿用原識別規格，新加入的 Blend 預設為 Fillet。舊有 Chamfer Edges 或 Variable Fillet 獨立節點會在圖表驗證時顯示不支援。固定距離倒角可改用 Fillet Edge，將 Blend 設為 Chamfer。

## 相關 Node

[BRep Topology](brep-topology.md)、[BRep Edges](brep-edges.md)。
