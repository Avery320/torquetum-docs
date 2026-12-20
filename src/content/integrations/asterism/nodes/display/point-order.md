---
title: "Point Order"
description: "依 Point List 原有順序連接相鄰點，並在每段終點顯示實體箭頭。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 40
inputs:
  - name: "Points"
    type: "Point List"
    description: "依現有順序連接的點，各分支獨立處理。"
  - name: "Size"
    type: "Number"
    description: "箭頭長度，控制項依專案長度單位顯示。"
    defaultValue: "0.1 m"
---

## 使用方式

從第 0 點指向第 1 點，再依序連到後續點。每段箭頭長度取 Size 與該線段長度的較小值，不會讓箭頭超過整段；重合點之間不畫箭頭。

此節點是 Torquetum 的順序顯示工具，不排序點，不自動閉合，也不跨分支連線。此節點只產生暫時的 Workspace 預覽，沒有資料輸出與 Bake；不修改輸入幾何或建立可保存的顯示模型。要保存幾何，應從上游幾何節點 Bake。

## 輸入限制

至少兩個點才會產生連線。顯示箭頭時 Size 必須有限且大於 0；Size 不控制線寬或點大小，沒有獨立顏色輸入。

## 相關 Node

[Point List](point-list.md)、[Cloud Display](cloud-display.md)。
