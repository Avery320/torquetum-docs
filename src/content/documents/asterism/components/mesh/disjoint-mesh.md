---
title: "Disjoint Mesh"
description: "將網格按共用拓撲邊的連通區域拆分成獨立 Mesh。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 200
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "可能含有多個連通區域的網格。"
outputs:
  - name: "Meshes"
    type: "Mesh List"
    description: "每個連通區域對應的獨立網格清單。"
---

## 使用方式

將 Mesh 接入後可使用 List Item 取出其中一個區域，或對各區域分別進行面積、體積或修復運算。可先用 Mesh Topology 查看各區域面索引。

## 輸入限制

只有頂點相接而沒有共用拓撲邊的區域會保持獨立。

## 相關 Node

[Mesh Topology](mesh-topology.md)、[Join Meshes](join-meshes.md)、[List Item](../list/list-item.md)。
