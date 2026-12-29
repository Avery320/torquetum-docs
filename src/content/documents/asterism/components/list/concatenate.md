---
title: "Concatenate"
description: "按各動態插槽順序直接串接文字片段。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 750
inputs:
  - name: "Part 0…"
    type: "Value"
    description: "可動態增加的文字片段輸入。"
outputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
---

## 使用方式

將文字接入 Part 0、Part 1 等，各個輸入按編號依序連接。需使用固定分隔符號串接清單時，可使用 Text Join。
