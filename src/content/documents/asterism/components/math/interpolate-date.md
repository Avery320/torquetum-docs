---
title: "Interpolate Date"
description: "依兩端日期或時間的毫秒差進行線性插值。"
groupId: math
group: Math
groupOrder: 60
category: "Time"
order: 760
inputs:
  - name: "Start"
    type: "Value"
    description: "起始位置或數值。"
  - name: "End"
    type: "Value"
    description: "結束位置或數值。"
  - name: "Parameter"
    type: "Number"
    description: "求值位置的參數。"
    defaultValue: "0.5"
outputs:
  - name: "Date"
    type: "Date"
    description: "日期資料。"
---

## 使用方式

Parameter 為 0 取得 Start、1 取得 End、0.5 取得兩端的時間中點。其他有限數值可對應插值或外插位置。

## 輸入限制

兩個端點須同為 Date 或同為 Time，結果必須在可表示的時間範圍內。
