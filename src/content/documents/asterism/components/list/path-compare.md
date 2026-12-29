---
title: "Path Compare"
description: "檢查分支路徑是否符合指定的路徑遮罩。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 200
inputs:
  - name: "Path"
    type: "Text"
    description: "欲檢查的完整分支路徑。"
    defaultValue: "{0}"
  - name: "Mask"
    type: "Text"
    description: "用於匹配路徑的遮罩。"
    defaultValue: "{0;*}"
outputs:
  - name: "Match"
    type: "Boolean"
    description: "路徑是否符合遮罩。"
---

## 使用方式

Mask 可使用指定索引、逗號分隔的多個索引、?（任意一層）及 *（任意零至多層）。例如 {0;*} 會匹配 {0}、{0;1} 和 {0;1;2}。

## 輸入限制

遮罩以大括號與分號表示各層，不可用來篩選分支內的個別項目。
