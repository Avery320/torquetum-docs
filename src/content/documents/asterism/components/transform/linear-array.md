---
title: "Linear Array"
description: "以 Direction 為每一步位移，輸出包含原件的線性陣列與對應 Transform 清單。"
groupId: transform
group: Transform
groupOrder: 55
category: "Array"
order: 160
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要變換的正式幾何，可為 Point、Plane、Curve、Mesh、Surface、BRep、Cross Section 或 Geometry Group。"
  - name: "Direction"
    type: "Vector"
    description: "每一步的完整位移，使用內部公尺分量。"
    defaultValue: "[1, 0, 0]"
  - name: "Count"
    type: "Number"
    description: "包含原件的總數，必須為正整數。"
    defaultValue: "10"
outputs:
  - name: "Geometry"
    type: "Geometry List"
    description: "依步數 0 到 Count − 1 排列的幾何。"
  - name: "Transforms"
    type: "Transform List"
    description: "與 Geometry 一一對應的矩陣，第一項為單位矩陣。"
---

## 使用方式

第 i 項位移為 `i × Direction`。Count 3、Direction `[2, 0, 0]` 時，位移是 0、2、4 公尺。這是清單輸出，不會建立 Geometry Group。

幾何結果支援 Preview 與 Bake，來源不被修改。

## 輸入限制

Count 至少為 1。Direction 不必單位化，也可為零向量；零向量會產生重疊項目。數值與產生的變換需有效有限。

## 相關 Node

[Move](move.md)、[Polar Array](polar-array.md)、[Group](group.md)。
