---
title: "Format"
description: "使用帶索引的文字模板及一組參數建立格式化文字。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 760
inputs:
  - name: "Format"
    type: "Text"
    description: "以 {0}、{1} 等索引標示參數位置的文字模板。"
    defaultValue: "{0}"
  - name: "Locale"
    type: "Text"
    description: "數值格式化語系。"
    defaultValue: "en"
  - name: "Values"
    type: "Value List"
    description: "對應模板索引的參數清單。"
outputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
---

## 使用方式

Format="Part {0} / {1}"、Values=[A,12] 時得到 Part A / 12。數字依 Locale 格式化，其他值則轉為對應文字。

## 輸入限制

模板中的每個索引都須能在 Values 找到對應項目，Locale 須為有效語系標記。
