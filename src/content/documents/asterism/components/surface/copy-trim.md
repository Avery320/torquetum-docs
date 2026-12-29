---
title: "Copy Trim"
description: "將來源曲面裁切輪廓依 UV 對應轉移到目標曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 440
inputs:
  - name: "Source"
    type: "Surface"
    description: "來源資料。"
  - name: "Target"
    type: "Surface"
    description: "目標資料。"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "求值後的曲面。"
---

## 使用方式

Source 提供既有裁切區域，Target 提供欲套用的曲面。元件以 UV 對應轉移裁切環，適用於不同空間位置但有相容參數化的曲面。

## 輸入限制

來源與目標須具有可對應的有效曲面域，輪廓轉移後需形成有效裁切。
