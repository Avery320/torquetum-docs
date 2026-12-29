---
title: "Construct Smooth Time"
description: "將可含小數的日、時、分、秒換算成毫秒時長。"
groupId: math
group: Math
groupOrder: 60
category: "Time"
order: 720
inputs:
  - name: "Days"
    type: "Number"
    description: "Days 的數值。"
    defaultValue: "0"
  - name: "Hours"
    type: "Number"
    description: "Hours 的數值。"
    defaultValue: "0"
  - name: "Minutes"
    type: "Number"
    description: "Minutes 的數值。"
    defaultValue: "0"
  - name: "Seconds"
    type: "Number"
    description: "Seconds 的數值。"
    defaultValue: "0"
outputs:
  - name: "Time"
    type: "Time"
    description: "時間資料。"
---

## 使用方式

使用 Days、Hours、Minutes、Seconds 表達經過的時間，可組合非整數分量或超過一天的時長。可接 Combine Date & Time 加至 UTC 日期。

## 輸入限制

各時間分量須有限，換算後的毫秒值須可表示。
