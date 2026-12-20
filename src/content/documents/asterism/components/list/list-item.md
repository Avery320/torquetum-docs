---
title: "List Item"
description: "依零起算 Index 取得同一分支清單中的單一項目。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 110
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
  - name: "Index"
    type: "Number"
    description: "非負整數索引，必須小於清單長度。"
    defaultValue: "0"
outputs:
  - name: "Item"
    type: "Value"
    description: "對應的原始項目，不深拷貝或轉換型別。"
---

## 使用方式

Index 0 取第一項。多個 Index 可共用候選 List，依索引輸入順序輸出；每個 Data Tree 分支分開取值。

結果包含正式幾何時支援 Preview 與 Bake，數字或文字不會因此變成可見幾何。

## 輸入限制

不支援負索引、循環 Wrap 或超界夾限；空清單或超界會回報錯誤。若取出 null／undefined，項目輸出規則會略過該值，不產生佔位資料。

## 相關 Node

[List Length](list-length.md)、[Sub List](sub-list.md)、[Branch](branch.md)。
