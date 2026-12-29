---
title: "Bar Graph"
description: "將 Data Tree 各分支的數值顯示為柱狀圖。"
groupId: display
group: Display
groupOrder: 70
category: "Graphs"
order: 420
inputs:
  - name: "Values"
    type: "Data Tree"
    description: "每個分支要繪製的數值序列。"
outputs:
  - name: "Samples"
    type: "Data Tree"
    description: "各柱的圖表取樣資料。"
---

## 使用方式

接入數值資料，每個分支依項目順序繪製一個值對應一根柱。Samples 回傳圖表所使用的取樣資料，保留分支結構。
