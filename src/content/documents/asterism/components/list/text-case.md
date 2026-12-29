---
title: "Text Case"
description: "依指定語系取得文字的大寫與小寫版本。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 790
inputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
    defaultValue: ""
  - name: "Locale"
    type: "Text"
    description: "大小寫轉換所使用的語系。"
    defaultValue: "en"
outputs:
  - name: "Upper"
    type: "Text"
    description: "語系轉換後的大寫文字。"
  - name: "Lower"
    type: "Text"
    description: "語系轉換後的小寫文字。"
---

## 使用方式

接入 Text 與 Locale，Upper 與 Lower 分別回傳轉換後的文字。有大小寫規則的字元依指定語系轉換。

## 輸入限制

Locale 須為有效語系標記。
