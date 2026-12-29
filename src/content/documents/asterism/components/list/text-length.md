---
title: "Text Length"
description: "計算文字包含的 Unicode 字碼點數量。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 830
inputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
    defaultValue: ""
outputs:
  - name: "Length"
    type: "Number"
    description: "來源文字的字碼點個數。"
---

## 使用方式

例如 A中 的結果為 2，每個 Unicode 字碼點計一次。由多個字碼點組合顯示的字元可能計為多項。
