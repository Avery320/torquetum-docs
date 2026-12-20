---
title: "BRep Edges"
description: "依面邊界使用次數，分類 Surface 或 BRep 的精確邊線。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 130
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要查詢拓撲邊線的 Surface 或 BRep。"
outputs:
  - name: "Naked"
    type: "Curve List"
    description: "只在一處面邊界使用的裸邊。"
  - name: "Interior"
    type: "Curve List"
    description: "在兩處面邊界使用的邊線，包含週期曲面的接縫。"
  - name: "Non-Manifold"
    type: "Curve List"
    description: "其餘非流形邊線，例如被三個以上面邊界共用的邊。"
---

## 使用方式

用 Naked 找出開口，用 Interior 讀取接縫與共用邊。若要同時取得面和頂點，可用 [Deconstruct BRep](deconstruct-brep.md)。
