---
title: "SubD Vertex Tags"
description: "依控制頂點 ID 設定或清除 SubD 角點標記。"
groupId: surface
group: Surface
groupOrder: 48
category: "SubD"
order: 70
inputs:
  - name: "SubD"
    type: "SubD"
    description: "含控制網格及銳邊、角點標記的細分資料。"
  - name: "Control IDs"
    type: "Number List"
    description: "Control IDs 的數值清單。"
  - name: "Corner"
    type: "Boolean"
    description: "Corner 的布林值。"
    defaultValue: "true"
outputs:
  - name: "SubD"
    type: "SubD"
    description: "含控制網格及銳邊、角點標記的細分資料。"
---

## 使用方式

先使用 SubD Vertices 讀取控制頂點 IDs，再設定 Corner。true 保留角點約束，false 移除角點標記。輸出更新後的 SubD 供細分求值。

## 輸入限制

索引必須存在於原控制拓撲。
