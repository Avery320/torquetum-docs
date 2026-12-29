---
title: "Relative Item"
description: "依相對路徑及項目偏移，配對同一棵 Data Tree 的資料。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 230
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整的 Data Tree。"
  - name: "Offset"
    type: "Text"
    description: "分支各層的整數偏移及可選的項目偏移。"
    defaultValue: "{0}(1)"
  - name: "Wrap Paths"
    type: "Boolean"
    description: "允許在同層兄弟路徑間循環。"
    defaultValue: "false"
  - name: "Wrap Items"
    type: "Boolean"
    description: "允許在目標分支內循環索引。"
    defaultValue: "false"
outputs:
  - name: "A"
    type: "Data Tree"
    description: "保持來源資料樹結構的 A。"
  - name: "B"
    type: "Data Tree"
    description: "與 A 位置對齊的相對項目樹。"
---

## 使用方式

Offset={0}(1) 將每項對應至同分支下一項；{0;1}(-1) 則對應至相鄰尾層分支的前一項。Wrap Paths 與 Wrap Items 可獨立開啟循環查詢，A 保留來源樹，B 回傳依 A 路徑及位置配對的資料。

## 輸入限制

路徑或項目不存在時，B 對應位置為 null。路徑偏移由最內層向外對齊。
