---
title: "Construct Exotic Date"
description: "以西曆或泰國佛曆年月日建立統一的 UTC 日期。"
groupId: math
group: Math
groupOrder: 60
category: "Time"
order: 710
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
  - name: "Calendar"
    type: "Select"
    description: "Calendar 的文字。"
    defaultValue: "buddhist"
    options: "Thai Buddhist / Gregorian。接線值依序為 buddhist / gregory。"
outputs:
  - name: "Date"
    type: "Date"
    description: "日期資料。"
---

## 使用方式

Calendar 選 Thai Buddhist 或 Gregorian。佛曆年份減去 543 換算成西曆年份，再建立該 UTC 日期的零點。

## 輸入限制

換算後年份須為 1 至 9999，月日需為有效西曆日期。
