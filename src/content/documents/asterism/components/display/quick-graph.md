---
title: "Quick Graph"
description: "將每個分支的數值按照輸入順序繪製成折線圖。"
groupId: display
group: Display
groupOrder: 70
category: "Graphs"
order: 440
inputs:
  - name: "Values"
    type: "Data Tree"
    description: "資料項目，保留 Data Tree 分支。"
outputs:
  - name: "Samples"
    type: "Data Tree"
    description: "依資料順序排列的圖表取樣。"
---

## 使用方式

接入一組數值資料，每個分支分別產生一條序列，以項目索引作為橫軸、數值作為縱軸。Samples 提供對應的圖表資料。
