---
title: "Cap Holes Ex"
description: "封閉平面開口並嘗試填補非平面開口，回傳新增面數與實體狀態。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 230
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要補面的 Surface 或 BRep。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "依結果拓撲回傳 Surface 或 BRep。"
  - name: "Caps"
    type: "Number"
    description: "新增的面數。"
  - name: "Solid"
    type: "Boolean"
    description: "結果的各部分均形成封閉實體時為 true。"
---

## 使用方式

若仍有開口，Solid 會回傳 false。可將 Geometry 接入 [BRep Edges](brep-edges.md)，從 Naked 找出尚未封閉的邊界。
