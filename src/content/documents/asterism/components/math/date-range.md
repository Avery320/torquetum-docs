---
title: "Date Range"
description: "依兩個日期或時間端點產生等間隔時間序列。"
groupId: math
group: Math
groupOrder: 60
category: "Time"
order: 740
inputs:
  - name: "Start"
    type: "Value"
    description: "起始位置或數值。"
  - name: "End"
    type: "Value"
    description: "結束位置或數值。"
  - name: "Count"
    type: "Number"
    description: "項目數量。"
    defaultValue: "5"
outputs:
  - name: "Dates"
    type: "Value List"
    description: "Dates 的資料清單。"
---

## 使用方式

接入 Start、End 與 Count，依相隔的 UTC 毫秒均勻分配時間點。Count 大於 1 時包含兩端；Count 為 1 時回傳起點。

## 輸入限制

Start、End 須同為 Date 或同為 Time，Count 為非負整數。
