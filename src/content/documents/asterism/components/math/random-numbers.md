---
title: "Random Numbers"
description: "依 Seed 產生可重現的隨機數列，以 Low、High 映射數值範圍。"
groupId: math
group: Math
groupOrder: 60
category: "Generate"
order: 170
inputs:
  - name: "Low"
    type: "Number"
    description: "範圍第一端點。"
    defaultValue: "0"
  - name: "High"
    type: "Number"
    description: "範圍第二端點。"
    defaultValue: "1"
  - name: "Count"
    type: "Number"
    description: "非負整數項目數，0 可輸出空清單。"
    defaultValue: "10"
  - name: "Seed"
    type: "Number"
    description: "整數種子，會轉成 32 位無號狀態。"
    defaultValue: "1"
outputs:
  - name: "Numbers"
    type: "Number List"
    description: "依 Seed 從頭產生的有限數列，Low < High 時位於 [Low, High)。"
---

## 使用方式

相同 Seed 與範圍會重現相同數列，不因重算自動換一批；只增加 Count 時既有前綴不變。需要不同數列時修改 Seed。

## 輸入限制

Count 必須非負整數，Seed 必須整數；種子按 32 位狀態轉換，某些不同整數會得到相同序列。Low／High 必須有限，相等時輸出常數，反向範圍不自動排序。結果須有限，這不是密碼學亂數。

## 相關 Node

[Remap](remap.md)、[Clamp](clamp.md)、[Number Slider](../parameter/number-slider.md)。
