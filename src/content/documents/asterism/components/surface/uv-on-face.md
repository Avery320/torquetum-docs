---
title: "UV On Face"
description: "將 U、V 比例組成一筆正規化 UV。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 120
inputs:
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面 BRep 可先解構並選定一張 Face。"
  - name: "U Ratio"
    type: "Number"
    description: "U domain 的 0 至 1 位置比例。"
    defaultValue: "0.5"
  - name: "V Ratio"
    type: "Number"
    description: "V domain 的 0 至 1 位置比例。"
    defaultValue: "0.5"
outputs:
  - name: "UV"
    type: "UV"
    description: "一筆正規化 [U, V]，可接 Point On UV、Normal On UV 或 Evaluate Surface。"
---

## 使用方式

以欄位或接線指定 U、V。將同一張 Surface 接入 UV On Face 與查詢節點，再將 UV 輸出接到查詢節點。兩個比例互相獨立，沿用 Data Tree 的分支與項目配對。

## 輸入限制

比例必須是有限數。小於 0 取 0，大於 1 取 1。查詢節點會將這組比例對應到原生曲面位置。
