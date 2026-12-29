---
title: "Align Planes"
description: "依前一個平面方向連續對齊整組 Plane。"
groupId: plane
group: Plane
groupOrder: 45
category: "Edit"
order: 80
inputs:
  - name: "Planes"
    type: "Plane List"
    description: "各參考平面的序列。"
  - name: "Master Plane"
    type: "Plane"
    description: "選填的第一個方向基準，未提供時採第一個輸入平面。"
outputs:
  - name: "Aligned Planes"
    type: "Plane List"
    description: "依輸入順序回傳方向已對齊的平面清單。"
---

## 使用方式

接入依順序排列的 Planes，可另外指定 Master Plane 作為初始參考。每個平面以先前對齊結果調整方向，適合處理沿曲線取樣的斷面或裝配定位序列。
