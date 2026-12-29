---
title: "MetaBall"
description: "在平面上依正電荷點的場強產生等值輪廓。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Cross Sections"
order: 150
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Charges"
    type: "Number List"
    description: "可選的正電荷強度清單。"
    defaultValue: "[]"
  - name: "Threshold"
    type: "Number"
    description: "判斷是否符合條件的閾值，至少 0。"
    defaultValue: "1"
  - name: "Through Point"
    type: "Point"
    description: "選填，用該位置的場強決定等值輪廓。"
  - name: "Sampling Length (0 = Auto)"
    type: "Number"
    description: "Sampling Length (0 = Auto) 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "0"
outputs:
  - name: "Isocurves"
    type: "Curve List"
    description: "在指定平面上的等值輪廓曲線。"
---

## 使用方式

接入 Points、Plane 及可選 Charges。Threshold 決定等值線的場強；若提供 Through Point 則依其位置的場強建立輪廓。Sampling Length 控制離散取樣尺度，0 為自動設定。

## 輸入限制

電荷與閾值須為正數；點集合應能形成有效等值區域。
