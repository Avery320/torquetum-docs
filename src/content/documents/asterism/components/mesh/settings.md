---
title: "Mesh Settings"
description: "設定 Surface 與 BRep 轉換為 Mesh 的離散精度及選填網格條件。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Convert"
order: 110
inputs:
  - name: "Preset"
    type: "Select"
    description: "Preset 的文字。"
    defaultValue: "speed"
    options: "Speed / Quality / Custom。接線值依序為 speed / quality / custom。"
  - name: "Custom Chord Tolerance"
    type: "Number"
    description: "自訂弦距容差，使用 Project 長度單位。"
    defaultValue: "0.002"
  - name: "Custom Angle (°)"
    type: "Number"
    description: "自訂角度偏差上限，使用度。"
    defaultValue: "12"
  - name: "Grid Aspect Ratio"
    type: "Number"
    description: "網格長寬比限制，0 表示不啟用。"
    defaultValue: "0"
  - name: "Minimum Refinement Edge"
    type: "Number"
    description: "最小細分邊長，0 表示不啟用。"
    defaultValue: "0"
  - name: "Maximum Edge"
    type: "Number"
    description: "最大邊長，0 表示不啟用。"
    defaultValue: "0"
  - name: "Stitch Seams"
    type: "Boolean"
    description: "是否縫合離散面接縫。"
    defaultValue: "true"
outputs:
  - name: "Mesh Settings"
    type: "Mesh Settings"
    description: "Mesh Settings 的資料。"
---

## 使用方式

Preset 選 Speed 或 Quality 使用相對精度。Custom 可設定絕對弦距及角度容差，並按需要限制網格比例、最小細分長度、最大邊長及接縫縫合。將輸出的 Mesh Settings 接入 Mesh BRep。

## 輸入限制

Custom Chord Tolerance 須為正數。啟用 Grid Aspect Ratio 時至少為 1，最小邊長不得大於有效的最大邊長；0 表示未啟用該限制。
