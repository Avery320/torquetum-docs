---
title: "Text Trim"
description: "選擇是否分別移除文字開頭與結尾的空白。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 850
inputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
    defaultValue: ""
  - name: "Start"
    type: "Boolean"
    description: "是否移除開頭空白。"
    defaultValue: "true"
  - name: "End"
    type: "Boolean"
    description: "是否移除結尾空白。"
    defaultValue: "true"
outputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
---

## 使用方式

Text 接入來源文字，Start 啟用時移除開頭空白，End 啟用時移除結尾空白。兩者皆啟用即可清除首尾空白，保留文字中間空白。
