---
title: "SubD Control Polygon"
description: "取得 SubD 的原始控制網格。"
groupId: surface
group: Surface
groupOrder: 48
category: "SubD"
order: 30
inputs:
  - name: "SubD"
    type: "SubD"
    description: "含控制網格及銳邊、角點標記的細分資料。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

接入 SubD，輸出含原控制拓撲的 Mesh。可用 Mesh Topology 檢查控制面及頂點，或編輯控制網格後重新建立 SubD。
