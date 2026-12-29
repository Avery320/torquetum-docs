---
title: "Closed Edges"
description: "將原生拓撲邊依開放、封閉分類，可追蹤相切邊鏈。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 220
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "Surface or BRep 的曲面或 BRep。"
  - name: "Include Tangent Chains"
    type: "Boolean"
    description: "Include Tangent Chains 的布林值。"
    defaultValue: "false"
  - name: "Tangent Angle (°)"
    type: "Number"
    description: "Tangent Angle (°) 的數值，範圍 0 至 180。"
    defaultValue: "1"
outputs:
  - name: "closed edges"
    type: "Curve List"
    description: "closed edges 的曲線清單。"
  - name: "closed indices"
    type: "Number List"
    description: "closed indices 的數值清單。"
  - name: "open edges"
    type: "Curve List"
    description: "open edges 的曲線清單。"
  - name: "open indices"
    type: "Number List"
    description: "open indices 的數值清單。"
---

## 使用方式

連接 Surface 或 BRep。預設判斷個別邊是否封閉；Include Tangent Chains 開啟時依 Tangent Angle 尋找連續相切邊鏈並分類。輸出的 open/closed 邊及索引各自成組。
