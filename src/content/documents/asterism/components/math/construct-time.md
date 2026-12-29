---
title: "Construct Time"
description: "由同一日內的時、分、秒建立 Time 資料。"
groupId: math
group: Math
groupOrder: 60
category: "Time"
order: 730
inputs:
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

設定 Hours、Minutes、Seconds。例如 8 時 30 分表示由當日零點起算的時間。可接 Combine Date & Time 配合 UTC 日期使用。

## 輸入限制

Hours 為 0 至 23 整數，Minutes 為 0 至 59 整數，Seconds 為 [0,60) 且可含小數。
