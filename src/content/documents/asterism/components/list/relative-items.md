---
title: "Relative Items"
description: "依相對路徑及項目偏移，在兩個 Data Tree 之間配對資料。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 240
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整的 Data Tree。"
  - name: "Other"
    type: "Data Tree"
    description: "依指定相對位置查詢的另一棵資料樹。"
  - name: "Offset"
    type: "Text"
    description: "各層路徑偏移及選用的項目偏移。"
    defaultValue: "{0}(1)"
  - name: "Wrap Paths"
    type: "Boolean"
    description: "在目標的同層兄弟路徑間循環。"
    defaultValue: "false"
  - name: "Wrap Items"
    type: "Boolean"
    description: "在目標分支內循環索引。"
    defaultValue: "false"
outputs:
  - name: "A"
    type: "Data Tree"
    description: "來源資料樹。"
  - name: "B"
    type: "Data Tree"
    description: "依來源結構配對的 Other 資料。"
---

## 使用方式

Tree 提供來源路徑與索引，Other 提供要查找的資料。Offset={0}(1) 搜尋 Other 同路徑的下一項；可獨立啟用路徑或項目循環。A 保留 Tree，B 為對應 Other 的查詢結果。

## 輸入限制

找不到相對路徑或項目時，B 對應位置為 null，輸出與來源樹結構一致。
