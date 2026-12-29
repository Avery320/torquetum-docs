---
title: "Construct Date"
description: "由西曆年月日及時分秒建立 UTC 日期時間。"
groupId: math
group: Math
groupOrder: 60
category: "Time"
order: 700
inputs:
  - name: "Year"
    type: "Number"
    description: "年份。"
    defaultValue: "2000"
  - name: "Month"
    type: "Number"
    description: "月份。"
    defaultValue: "1"
  - name: "Day"
    type: "Number"
    description: "日期。"
    defaultValue: "1"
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
  - name: "Date"
    type: "Date"
    description: "日期資料。"
---

## 使用方式

指定 Year、Month、Day 與 Hours、Minutes、Seconds，結果為統一 UTC Date 資料，可接 Deconstruct Date 或 Date Range。Seconds 可包含小數秒。

## 輸入限制

西曆年份 1 至 9999，日期須實際存在，鐘點值在單日範圍內。
