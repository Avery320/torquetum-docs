---
title: "Point In Trim"
description: "檢查 UV 是否位於曲面的裁切外框內且不在孔洞內。"
groupId: surface
group: Surface
groupOrder: 48
category: "Analysis"
order: 560
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "Surface or BRep 的曲面或 BRep。"
  - name: "UV"
    type: "UV or Point"
    description: "曲面 U、V 參數。"
  - name: "Normalized UV"
    type: "Boolean"
    description: "Normalized UV 的布林值。"
    defaultValue: "true"
  - name: "Face Index"
    type: "Number"
    description: "零起算的面索引，至少 0。"
    defaultValue: "0"
outputs:
  - name: "Inside"
    type: "Boolean"
    description: "Inside 的布林值。"
---

## 使用方式

接入 Surface 或 BRep 以及 UV，Normalized UV 開啟時使用 [0,1] 參數域，否則依原生參數域判斷。Face Index 指定形體的面。位於裁切邊界上的 UV 亦算 Inside。

## 輸入限制

Face Index 須為有效非負面索引，UV 須有限。
