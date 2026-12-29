---
title: "Ease"
description: "將 0～1 的 X 經選定緩動函數處理，再映射至 Min、Max。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 50
inputs:
  - name: "X"
    type: "Number"
    description: "有限輸入比例，限制在 0 至 1。"
    defaultValue: "0.5"
  - name: "Min"
    type: "Number"
    description: "目標範圍起點。"
    defaultValue: "0"
  - name: "Max"
    type: "Number"
    description: "目標範圍終點。"
    defaultValue: "1"
outputs:
  - name: "Result"
    type: "Number"
    description: "所選運算的有限數值結果。"
controls:
  - name: "Ease"
    type: "Select"
    description: "選擇緩動曲線。"
    defaultValue: "easeInSine"
    options: "easeInSine / easeOutSine / easeInOutSine / easeInQuad / easeOutQuad / easeInOutQuad / easeInCubic / easeOutCubic / easeInOutCubic / easeInQuart / easeOutQuart / easeInOutQuart / easeInQuint / easeOutQuint / easeInOutQuint / easeInExpo / easeOutExpo / easeInOutExpo / easeInCirc / easeOutCirc / easeInOutCirc / easeInElastic / easeOutElastic / easeInOutElastic / easeInBack / easeOutBack / easeInOutBack / easeInBounce / easeOutBounce / easeInOutBounce。"
---

## 使用方式

先以所選函數處理 X，再由 0～1 映射至 Min～Max。這是數值求值，不會自行播放動畫或依時間更新；需由上游提供變化的 X。

## 輸入限制

X 必須在 0 至 1 內，Min／Max 與結果須有限。Elastic、Back 等函數可能超越 0～1，因此結果不保證位於 Min、Max 之間；節點沒有自動 Clamp。反向目標範圍不會自動排序。

## 相關 Node

[Remap](remap.md)、[Clamp](clamp.md)、[Lerp](lerp.md)。
