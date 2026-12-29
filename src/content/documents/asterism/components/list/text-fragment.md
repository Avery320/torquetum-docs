---
title: "Text Fragment"
description: "依字碼點索引及數量擷取文字片段。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 810
inputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
    defaultValue: ""
  - name: "Start"
    type: "Number"
    description: "片段開始的零起算 Unicode 字碼點索引。"
    defaultValue: "0"
  - name: "Length"
    type: "Number"
    description: "欲擷取的字碼點個數。"
    defaultValue: "1"
outputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
---

## 使用方式

Text="Torquetum"、Start=0、Length=3 得 Tor。Start 為負值時從末端反向定位；Length 指定要取出的字碼點數量。

## 輸入限制

Start 與 Length 為整數，非正長度回傳空字串，超界時依可用字元範圍取值。
