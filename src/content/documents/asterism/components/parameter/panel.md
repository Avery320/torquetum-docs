---
title: "Panel"
description: "顯示輸入的 Data Tree，並將原始資料傳遞至 Output。未連線時可編輯文字，輸出一筆 Text 資料。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Create"
order: 40
inputs:
  - name: "Input"
    type: "Data Tree"
    description: "以 Tree 方式接收要顯示與傳遞的資料；未連線時使用 Panel 中輸入的文字。"
    defaultValue: ""
outputs:
  - name: "Output"
    type: "Data Tree"
    description: "預設保留輸入的資料型別、分支路徑與順序；未連線時輸出一筆文字。"
---

## 使用方式

未連線時，直接在 Panel 內輸入文字。即使文字有多行，輸出仍是一筆 Text，不會依換行拆成 List。

接上 Input 後，Panel 顯示分支與項目，Output 傳遞原始資料。畫面中的 Point、Curve 等文字摘要只是顯示方式，不會將幾何轉成文字。Input 只接受一條連線，需要顯示多個來源時，先以 [Merge](../list/merge.md) 合併再接入。

調整 Panel 大小可改變可見範圍；超出範圍的內容可捲動查看。

## 輸入限制

Panel 本身不提供幾何 Preview 或 Bake。需要預覽或 Bake 幾何時，可將 Output 接到 [Geometry](geometry.md) 或對應型別的參數節點。

## 相關 Node

[Geometry](geometry.md)、[Number Slider](number-slider.md)、[Boolean](boolean.md)。
