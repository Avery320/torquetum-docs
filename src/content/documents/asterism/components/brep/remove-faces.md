---
title: "Remove Faces"
description: "移除選定的面並修補周圍幾何，建立有效結果。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 250
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要操作的 Surface 或 BRep。索引須對應到此來源的拓樸。"
  - name: "Face Indices"
    type: "Number List"
    description: "來源 Face 的零起始索引清單，不可重複。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "操作完成後的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "原本與結果拓樸間的生成、修改及刪除關係。"
---

## 使用方式

將來源幾何與不需要的面索引接入，例如選取可被相鄰面修補的局部特徵。輸出新的 Geometry，再以 BRep Topology 檢查其拓樸。

## 輸入限制

選定面移除後必須能修補成有效幾何。若目的是建立具壁厚的開口實體，可使用 Shell。

## 相關 Node

[BRep Topology](brep-topology.md)、[Shell](shell.md)。
