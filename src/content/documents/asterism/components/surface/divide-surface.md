---
title: "Divide Surface"
description: "分割曲面的 UV 範圍，保留修剪面內的格點、法線與 UV。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 110
inputs:
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面 BRep 可先解構並選定一張 Face。"
  - name: "U Count"
    type: "Number"
    description: "U 方向的等參數分格數，必須為正整數。"
    defaultValue: "10"
  - name: "V Count"
    type: "Number"
    description: "V 方向的等參數分格數，必須為正整數。"
    defaultValue: "10"
outputs:
  - name: "Points"
    type: "Point Tree"
    description: "先依 U、再依 V 排列。孔洞和裁切範圍外的格點留空。"
  - name: "Normals"
    type: "Vector Tree"
    description: "各格點的單位曲面法線，依 Face 朝向修正，與 Points 對應。"
  - name: "Parameters"
    type: "UV Tree"
    description: "各格點的 [0, 1] 正規化 UV，與 Points 對應。"
---

## 使用方式

每張 Surface 有 `(U Count + 1) × (V Count + 1)` 個格點位置。每個 U 位置各有一個分支，分支內按 V 排列。三個輸出共用同一個格點順序，孔洞和外框之外的位置一起留空。

格點以 UV 等參數間距排列。Parameters 可直接接到 Point On UV、Normal On UV 或 Evaluate Surface。Points 支援 Preview 與 Bake。

## 輸入限制

兩個 Count 都必須是至少 1 的整數。Face 邊界上的格點會保留。

奇異點或無法取得法線的位置可能使核心運算失敗。同一分支輸入多張 Surface 時，各張面的格點會各自保留分支。

## 相關 Node

[Surface Domain](surface-domain.md)、[Surface Frames](surface-frames.md)、[Evaluate Surface](evaluate-surface.md)、[Boundary Surface](boundary-surface.md)、[Iso Curve](iso-curve.md)。
