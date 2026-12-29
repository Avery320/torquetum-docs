---
title: "Deconstruct Path"
description: "將 Data Tree 的路徑拆解成各層數值索引。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 170
inputs:
  - name: "Path"
    type: "Text"
    description: "Data Tree 路徑。"
    defaultValue: "{0}"
outputs:
  - name: "Indices"
    type: "Number List"
    description: "各層路徑依序對應的索引。"
---

## 使用方式

輸入 {0;2;1}，得到 [0,2,1]。可修改個別索引後透過 Construct Path 建立新路徑。

## 輸入限制

需輸入有效的 Data Tree 路徑格式，索引非負。
