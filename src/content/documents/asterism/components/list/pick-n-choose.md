---
title: "Pick'n'Choose"
description: "從多個清單的相同位置依循環圖樣選取資料。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 320
inputs:
  - name: "Pattern"
    type: "Value List"
    description: "循環使用的來源插槽索引。"
  - name: "Stream 0…"
    type: "Value List"
    description: "依編號參與逐位置選取的來源清單。"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

接入 Stream 0、Stream 1 等清單，Pattern 如 [0,1,1]。每個位置依圖樣選擇來源，從被選清單的相同索引取得項目。輸出長度為最長來源清單，該位置缺值時保留 null。

## 輸入限制

Pattern 為非空的零起算插槽索引序列。
