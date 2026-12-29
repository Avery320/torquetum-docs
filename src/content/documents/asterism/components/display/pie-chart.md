---
title: "Pie Chart"
description: "按 Data Tree 分支統計文字類別的出現頻率並顯示圓餅圖。"
groupId: display
group: Display
groupOrder: 70
category: "Graphs"
order: 430
inputs:
  - name: "Categories"
    type: "Data Tree"
    description: "要統計出現頻率的類別資料。"
outputs:
  - name: "Samples"
    type: "Data Tree"
    description: "各類別的名稱與出現數量。"
---

## 使用方式

接入類別文字，例如 A、B、A，元件統計同一分支的各類別數量並繪製其相對比例。Samples 提供類別與數量的取樣資料。
