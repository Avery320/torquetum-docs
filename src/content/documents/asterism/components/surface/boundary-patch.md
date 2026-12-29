---
title: "Boundary Patch"
description: "依二至四條曲線邊界建立一張曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 100
inputs:
  - name: "Boundary Edges"
    type: "Curve List"
    description: "構成曲面邊界的二至四條單一曲線邊，依邊界順序提供。"
  - name: "Filling Style"
    type: "Text"
    description: "控制邊界間的曲面填補樣式。"
    defaultValue: "coons"
    options: "stretch / coons / curved"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "依指定邊界建立的 Surface。"
---

## 使用方式

將形成有效邊界的曲線依序接入 Boundary Edges。選擇 stretch、coons 或 curved 檢視不同填補造型。輸出可再進行曲面取樣、偏移或厚度操作。

## 輸入限制

各輸入須為可用的曲線邊並形成可填補的邊界。多段 Wire 可先用 Explode 拆分。邊數或幾何條件不符合時會回報錯誤。

## 相關 Node

[Fill Patch](fill-patch.md)、[Explode](../curve/explode.md)。
