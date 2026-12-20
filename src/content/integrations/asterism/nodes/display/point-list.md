---
title: "Point List"
description: "顯示 Point List 原有順序的零起算索引，並可選擇連接相鄰點。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 30
inputs:
  - name: "Points"
    type: "Point List"
    description: "按現有順序顯示的點，各分支獨立處理。"
  - name: "Tags"
    type: "Boolean"
    description: "顯示每次清單求值的 0 起算索引。"
    defaultValue: "true"
  - name: "Lines"
    type: "Boolean"
    description: "依順序連接相鄰點，不跨分支連線。"
    defaultValue: "false"
  - name: "Size"
    type: "Number"
    description: "索引文字的世界空間高度，控制項依專案長度單位顯示。"
    defaultValue: "0.5 m"
---

## 使用方式

Tags 控制索引文字，Lines 控制相鄰連線。每個分支由 0 開始編號；不重排、不修改點，也不自動將最後一點接回第一點。Size 只控制文字，不控制線寬。

此節點只產生暫時的 Workspace 預覽，沒有資料輸出與 Bake；不修改輸入幾何或建立可保存的顯示模型。要保存幾何，應從上游幾何節點 Bake。

## 輸入限制

Points 需為 Point 清單；空清單沒有顯示。顯示文字時 Size 需為正值。這是順序標註，不是排序演算法，也沒有可接到下游的 Point 輸出。

## 相關 Node

[Point Order](point-order.md)、[Cloud Display](cloud-display.md)、[Point 參數](../parameter/point.md)。
