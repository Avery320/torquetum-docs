---
title: "Lerp"
description: "以 Start ＋ (End − Start) × T 線性插值數值，可在範圍外外插。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 90
inputs:
  - name: "Start"
    type: "Number"
    description: "起點數值。"
    defaultValue: "0"
  - name: "End"
    type: "Number"
    description: "終點數值。"
    defaultValue: "1"
  - name: "T"
    type: "Number"
    description: "有限比例，沒有 0 至 1 的限制。"
    defaultValue: "0.5"
outputs:
  - name: "Result"
    type: "Number"
    description: "所選運算的有限數值結果。"
---

## 使用方式

T 為 0 輸出 Start、1 輸出 End、0.5 輸出平均值。小於 0 或大於 1 時沿同一線性方向外插，不自動 Clamp。

## 輸入限制

所有數值與結果須有限。這是數字插值；目前 Interpolate Vector 的原生端點權重順序不同，不應混用兩者的端點假設。

## 相關 Node

[Remap](remap.md)、[Interpolate Vector](../vector/interpolate-vector.md)、[Clamp](clamp.md)。
