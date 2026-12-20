---
title: "Source BRep"
description: "從輸入面的來源定義取得完整原生形狀。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 140
inputs:
  - name: "Surfaces"
    type: "Surface List"
    description: "由原生拓撲取出的面，例如 Loft、Extrude、Revolve、Pipe 或 Deconstruct BRep 的輸出。"
outputs:
  - name: "BReps"
    type: "BRep List"
    description: "每個來源在同一分支只輸出一次，包含該來源的所有面。"
---

## 使用方式

將 Pipe 的 Caps 設為 Flat，將 Surface 接到 Source BRep，再把 BReps 接到 Volume，即可量測包含兩個端蓋的完整實體。查詢共用邊時，將 BReps 接到 BRep Edges，即可依完整拓撲分類。

接入單一面也會取回它的完整來源。輸出沿用原生來源定義，因此開口外殼仍是開口外殼。獨立建立或經 UV 編輯、偏移、變換的 Surface，請直接接收該面的操作。

## 相關 Node

[Pipe](../surface/pipe.md)、[Deconstruct BRep](deconstruct-brep.md)、[BRep Edges](brep-edges.md)、[Volume](volume.md)。
