---
title: "Loft"
description: "依指定截面及 Loft 設定建立放樣曲面，支援截面方向、接縫調整與重建。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 270
inputs:
  - name: "Profiles"
    type: "Curve List"
    description: "依放樣順序排列的至少兩條 Curve；各分支獨立處理。"
  - name: "Closed"
    type: "Boolean"
    description: "沿截面排列方向閉合放樣，不是將每條截面改為封閉。"
    defaultValue: "false"
  - name: "Periodic"
    type: "Boolean"
    description: "使用週期放樣，需同時開啟 Closed。"
    defaultValue: "false"
  - name: "Straight"
    type: "Boolean"
    description: "以直線／ruled 方式連接放樣截面。"
    defaultValue: "false"
  - name: "Periodic Sections"
    type: "Number"
    description: "週期路徑的截面取樣設定，必須為正整數。"
    defaultValue: "10"
  - name: "Tolerance"
    type: "Number"
    description: "非負建模容差，控制項依專案長度單位顯示。"
    defaultValue: "0.000001"
  - name: "Parametrization"
    type: "Text"
    description: "選擇截面方向的參數化方式。"
    defaultValue: "kernel-default"
    options: "Kernel Default / Chord Length / Centripetal / Iso Parametric；接線值為 kernel-default / chord-length / centripetal / iso-parametric。"
  - name: "Align Directions and Seams"
    type: "Boolean"
    description: "是否在放樣前對齊截面方向與接縫。"
    defaultValue: "false"
  - name: "Rebuild Point Count"
    type: "Number"
    description: "截面重建的控制點數，0 停用。"
    defaultValue: "0"
  - name: "Refit Tolerance"
    type: "Number"
    description: "截面擬合容差，0 停用。"
    defaultValue: "0"
  - name: "Loft Options"
    type: "Loft Options"
    description: "由 Loft Options 提供的集中設定，接入後覆寫個別設定。"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "放樣結果的精確曲面。"
---

## 使用方式

依放樣次序接入至少兩條符合開放或封閉類型的 Profiles。使用 Closed、Periodic、Straight 和 Parametrization 設定放樣方式。Align Directions and Seams 可先對齊截面，Rebuild Point Count 或 Refit Tolerance 啟用前處理。亦可接 Loft Options，接入後採該設定物件而非個別欄位值。輸出的 Surface 可接續 UV 分割或 Source BRep 及 Cap Holes 建立整體拓撲。

## 輸入限制

Periodic 須搭配 Closed，Periodic Sections 為正整數，Tolerance 及 Refit Tolerance 非負。截面結構及重建設定須能形成有效放樣。

## 相關 Node

[Reverse Curve](../curve/reverse-curve.md)、[Deconstruct BRep](../brep/deconstruct-brep.md)、[Extrude](extrude.md)。
