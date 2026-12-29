---
title: "Combine Data"
description: "依輸入優先順序合併多個清單的非空項目。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 280
inputs:
  - name: "Stream 0…"
    type: "Value List"
    description: "可動態增加的來源清單，編號較小者優先。"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Indices"
    type: "Value List"
    description: "每項的來源插槽索引，沒有來源時為 -1。"
---

## 使用方式

自 Stream 0 開始逐項檢查各清單相同位置，選用第一個非 null 或 undefined 的值。輸出長度為最長清單長度；全部缺值的位置保留 null，Indices 回傳來源插槽編號。
