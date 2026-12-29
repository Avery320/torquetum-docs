---
title: "Map to Surface"
description: "依兩個曲面公開的 UV 參數位置將來源曲線控制資料映射至目標面。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 320
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Source Surface"
    type: "Surface"
    description: "Source Surface 的曲面。"
  - name: "Target Surface"
    type: "Surface"
    description: "Target Surface 的曲面。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
---

## 使用方式

接入 Curve、Source Surface 及 Target Surface。來源曲線控制位置經來源面參數轉換成目標面的位置，可在具相容 U/V 方向的不同曲面間傳遞曲線圖樣。

## 輸入限制

兩個曲面須可求值，來源控制位置及目標 UV 需在可映射範圍。
