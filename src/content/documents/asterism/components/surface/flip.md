---
title: "Flip Surface"
description: "反轉曲面法向，或依參考曲面法向對齊。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 480
inputs:
  - name: "Surface"
    type: "Surface"
    description: "曲面。"
  - name: "Guide"
    type: "Surface"
    description: "Guide 的曲面。"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "求值後的曲面。"
  - name: "Flipped"
    type: "Boolean"
    description: "指出是否發生反轉。"
---

## 使用方式

單獨接入 Surface 會反轉其方向；若提供 Guide 曲面，元件比較法向後才決定是否反轉，Flipped 表示是否實際進行方向變更。
