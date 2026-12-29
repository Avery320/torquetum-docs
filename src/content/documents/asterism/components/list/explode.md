---
title: "Explode Tree"
description: "將 Data Tree 的各分支分開至個別輸出插槽。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 180
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整的 Data Tree。"
outputs:
  - name: "Branch 0…"
    type: "Data Tree"
    description: "動態分支輸出，各插槽保存來源樹的一個完整分支。"
---

## 使用方式

接入 Tree，元件依分支順序建立 Branch 0、Branch 1 等輸出，插槽數隨分支數量調整。每個輸出保留其原始路徑及項目。
