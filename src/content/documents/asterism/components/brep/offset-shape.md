---
title: "Offset Shape"
description: "以指定距離及長度容差偏移 Surface 或 BRep。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 340
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "正式 Surface 或 BRep，不接受 Curve 或 Mesh。"
  - name: "Distance"
    type: "Number"
    description: "帶正負號的長度，依專案長度單位計算。方向依幾何面向而定。"
    defaultValue: "0.1"
  - name: "Tolerance"
    type: "Number"
    description: "正長度容差，依專案長度單位計算。"
    defaultValue: "0.000001"
  - name: "Join Type"
    type: "Text"
    description: "偏移面的接合方式。"
    defaultValue: "Arc"
    options: "Arc / Intersection。接線值依序為 arc / intersection。"
  - name: "Remove Internal Edges"
    type: "Boolean"
    description: "是否移除內部邊。"
    defaultValue: "false"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "開放單面回傳 Surface，多面外殼或實體回傳 BRep，支援 Preview／Bake。"
---

## 使用方式

接入 Surface 或 BRep，再指定帶正負號的 Distance。需要時可調整 Join Type 等選項。

Distance 為 0 時回傳來源幾何並保留其型別。非零結果可以是 Face／Shell／Solid，不保證封閉。

## 輸入限制

Distance 必須有限、Tolerance 必須為正。偏移不會自動修復自交；過大的向內偏移、狹窄特徵或其他無效結果會回報錯誤，不自動補面、加大容差或改用 Mesh。

Volume 和 Solid Boolean 需要有效的 Solid。Surface Slice 可接 Surface 或 BRep。
