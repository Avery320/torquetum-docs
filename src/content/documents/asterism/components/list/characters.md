---
title: "Characters"
description: "將文字拆成 Unicode 字碼點及對應字碼值。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 740
inputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
    defaultValue: ""
outputs:
  - name: "Characters"
    type: "Value List"
    description: "依輸入順序排列的 Unicode 字碼點文字。"
  - name: "Codes"
    type: "Value List"
    description: "每個字碼點對應的無符號整數值。"
---

## 使用方式

例如輸入 A中，Characters 得 [A,中]，Codes 得 [65,20013]。組合字元或由多個字碼點組成的圖示可能拆成多項。
