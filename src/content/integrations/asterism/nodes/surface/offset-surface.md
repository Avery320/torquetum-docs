---
title: "Offset Surface"
description: "將單面曲面沿法線偏移，保留結果的裁切邊界並輸出 Surface。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 30
inputs:
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面結果可先用 Deconstruct BRep 選出所需的面。"
  - name: "Distance"
    type: "Number"
    description: "帶正負號的距離，使用專案長度單位。零距離輸出來源的面。"
    defaultValue: "0.1 m"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "偏移後的單一曲面，可接入 Area、Divide Surface 等操作。"
---

## 輸入限制

偏移須產生一張有效的 Face。曲率、狹窄區域或過大距離使結果失效時，節點會回報錯誤。多面或實體需要整體偏移時可用 [Offset Shape](../brep/offset-shape.md)。
