---
title: "Text Join"
description: "以指定分隔符連接分支的各文字項目。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 820
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Separator"
    type: "Text"
    description: "加在相鄰文字項目之間的分隔字串。"
    defaultValue: ","
outputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
---

## 使用方式

List=[A,B,C]、Separator="," 時，得到 A,B,C。每個 Data Tree 分支獨立連接。
