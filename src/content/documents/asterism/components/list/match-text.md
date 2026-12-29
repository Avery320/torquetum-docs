---
title: "Match Text"
description: "判斷文字是否符合萬用字元遮罩或正規表示式。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 770
inputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
    defaultValue: ""
  - name: "Pattern"
    type: "Text"
    description: "萬用字元遮罩或正規表示式。"
    defaultValue: "*"
  - name: "Regular expression"
    type: "Boolean"
    description: "啟用正規表示式比對。"
    defaultValue: "false"
  - name: "Case sensitive"
    type: "Boolean"
    description: "是否區分大小寫。"
    defaultValue: "true"
outputs:
  - name: "Match"
    type: "Boolean"
    description: "Match 的布林值。"
---

## 使用方式

Regular expression 關閉時，Pattern 使用 * 代表任意字元序列、? 代表單一字元，匹配完整文字。啟用 Regular expression 時，Pattern 直接使用正規表示式。Case sensitive 控制是否區分大小寫。

## 輸入限制

正規表示式模式需要有效的表示式語法。
