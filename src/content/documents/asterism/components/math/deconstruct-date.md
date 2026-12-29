---
title: "Deconstruct Date"
description: "將日期或時間資料拆為 UTC 年、月、日、時、分、秒。"
groupId: math
group: Math
groupOrder: 60
category: "Time"
order: 750
inputs:
  - name: "Date"
    type: "Date"
    description: "日期資料。"
outputs:
  - name: "year"
    type: "Number"
    description: "年份。"
  - name: "month"
    type: "Number"
    description: "月份。"
  - name: "day"
    type: "Number"
    description: "日期。"
  - name: "hours"
    type: "Number"
    description: "hours 的數值。"
  - name: "minutes"
    type: "Number"
    description: "minutes 的數值。"
  - name: "seconds"
    type: "Number"
    description: "seconds 的數值。"
---

## 使用方式

接入 Date，依 UTC 讀取時間分量。秒數包含毫秒的小數部分，可供日期格式與時間計算。
