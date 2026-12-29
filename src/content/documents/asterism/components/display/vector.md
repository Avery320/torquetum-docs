---
title: "Vector Display"
description: "從錨點顯示指定向量或向量場在該位置的取樣值。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 250
inputs:
  - name: "Anchor"
    type: "Point"
    description: "向量箭頭的起點及取樣位置。"
  - name: "Vector"
    type: "Vector"
    description: "方向及分量向量。"
  - name: "Field"
    type: "Field"
    description: "可選的向量場資料。"
---

## 使用方式

接入 Anchor 與 Vector，或接入 Field 讓元件於 Anchor 位置取樣。Field 接入時優先使用場取樣值，零長向量不產生可見預覽。
