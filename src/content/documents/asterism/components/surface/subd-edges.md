---
title: "SubD Edges"
description: "讀取控制邊、極限邊折線、標記與控制邊 ID。"
groupId: surface
group: Surface
groupOrder: 48
category: "SubD"
order: 40
inputs:
  - name: "SubD"
    type: "SubD"
    description: "含控制網格及銳邊、角點標記的細分資料。"
  - name: "Subdivision Level"
    type: "Number"
    description: "Subdivision Level 的數值，範圍 1 至 7。"
    defaultValue: "2"
outputs:
  - name: "Control Lines"
    type: "Curve List"
    description: "控制網格的直線邊。"
  - name: "Limit Polylines"
    type: "Curve List"
    description: "指定層級的極限邊取樣折線。"
  - name: "Tags"
    type: "Text List"
    description: "每條控制邊的銳邊或平滑狀態。"
  - name: "IDs"
    type: "Number List"
    description: "控制邊的零起算 ID。"
---

## 使用方式

接入 SubD 與細分層級。Control Lines 表示原控制邊，Limit Polylines 表示其細分後的曲線近似。Tags 與 IDs 按控制邊順序對應，可用於 SubD Edge Tags 設定銳邊。
