---
title: "Tween Curve"
description: "依兩條曲線的對應弧長位置建立中間曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 930
inputs:
  - name: "Curve A"
    type: "Curve"
    description: "Curve A 的曲線。"
  - name: "Curve B"
    type: "Curve"
    description: "Curve B 的曲線。"
  - name: "Factor"
    type: "Number"
    description: "運算比例，範圍 0 至 1。"
    defaultValue: "0.5"
  - name: "Length Divisions"
    type: "Number"
    description: "Length Divisions 的數值，至少 2。"
    defaultValue: "32"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
---

## 使用方式

接入 Curve A 與 B，Factor 為 0 輸出 A，1 輸出 B，0.5 取得中間形狀。Length Divisions 控制弧長對應取樣的數量。

## 輸入限制

Factor 介於 0 至 1，取樣數量必須足夠支援來源曲線的開放或封閉形式。
