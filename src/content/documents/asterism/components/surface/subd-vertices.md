---
title: "SubD Vertices"
description: "取得 SubD 控制點與對應的極限位置、標記及頂點 ID。"
groupId: surface
group: Surface
groupOrder: 48
category: "SubD"
order: 50
inputs:
  - name: "SubD"
    type: "SubD"
    description: "含控制網格及銳邊、角點標記的細分資料。"
outputs:
  - name: "Control Points"
    type: "Point List"
    description: "控制網格的原始頂點位置。"
  - name: "Limit Points"
    type: "Point List"
    description: "各控制頂點對應的細分極限位置。"
  - name: "Tags"
    type: "Text List"
    description: "依控制頂點順序排列的標記。"
  - name: "IDs"
    type: "Number List"
    description: "控制頂點的零起算 ID。"
---

## 使用方式

接入 SubD。比較 Control Points 和 Limit Points 可檢查細分造成的位置變化；Tags 與 IDs 用於辨識角點及更新控制頂點標記。
