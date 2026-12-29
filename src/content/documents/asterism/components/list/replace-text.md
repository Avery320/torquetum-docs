---
title: "Replace Text"
description: "將文字中所有與搜尋字串相符的片段取代。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 780
inputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
    defaultValue: ""
  - name: "Search"
    type: "Text"
    description: "欲尋找的原始文字片段。"
    defaultValue: ""
  - name: "Replacement"
    type: "Text"
    description: "替換匹配片段的新文字。"
    defaultValue: ""
outputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
---

## 使用方式

Text="A-B-A"、Search="A"、Replacement="C" 會得到 C-B-C。搜尋使用固定字串，Search 留空時保留來源文字。
