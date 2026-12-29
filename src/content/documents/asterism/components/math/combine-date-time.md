---
title: "Combine Date & Time"
description: "將 UTC 日期的日期部分與時間或經過時長合併。"
groupId: math
group: Math
groupOrder: 60
category: "Time"
order: 690
inputs:
  - name: "Date"
    type: "Date"
    description: "日期資料。"
  - name: "Time"
    type: "Time"
    description: "時間資料。"
outputs:
  - name: "Date"
    type: "Date"
    description: "日期資料。"
---

## 使用方式

接入 Date 與 Time，元件採 Date 的 UTC 當日零點並加上 Time。使用 Construct Smooth Time 的時長時，若超過一天可跨日。

## 輸入限制

第一個輸入須為有效日曆日期，第二個須為日期或時間資料。
