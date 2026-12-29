---
title: "SubD Edge Tags"
description: "依控制邊 ID 設定或清除 SubD 銳邊標記。"
groupId: surface
group: Surface
groupOrder: 48
category: "SubD"
order: 60
inputs:
  - name: "SubD"
    type: "SubD"
    description: "含控制網格及銳邊、角點標記的細分資料。"
  - name: "Control IDs"
    type: "Number List"
    description: "Control IDs 的數值清單。"
  - name: "Crease"
    type: "Boolean"
    description: "Crease 的布林值。"
    defaultValue: "true"
outputs:
  - name: "SubD"
    type: "SubD"
    description: "含控制網格及銳邊、角點標記的細分資料。"
---

## 使用方式

先使用 SubD Edges 讀取控制邊 IDs，再將指定索引送入 Control IDs。Crease 為 true 時加入銳邊標記，false 時移除。接 Mesh from SubD 可查看更新後的極限表面。

## 輸入限制

索引必須存在於控制網格的邊資料。
