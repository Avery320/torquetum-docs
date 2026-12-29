---
title: "Face Boundaries"
description: "取得每個邏輯 Mesh 面的封閉外框折線。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 240
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
outputs:
  - name: "Face Boundaries"
    type: "Curve List"
    description: "Face Boundaries 的曲線清單。"
---

## 使用方式

接入 Mesh，依邏輯面順序回傳其外框。四邊面輸出四條外邊構成的折線，適合取得面輪廓或依面建立其他曲線。
