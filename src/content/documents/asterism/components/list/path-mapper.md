---
title: "Path Mapper"
description: "以路徑映射規則重新排列 Data Tree 的分支及項目順序。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 210
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整的 Data Tree。"
  - name: "Rule"
    type: "Text"
    description: "來源與目標的路徑及可選項目索引映射規則。"
    defaultValue: "{A;B} → {B}"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "求值後的完整的 Data Tree。"
---

## 使用方式

Rule 以 → 或 -> 連接來源與目標，例如 {A;B} → {B} 將兩層路徑依第二層合併；{A;B}(i) → {A;i}(B) 可使用原項目索引建立新路徑，並依 B 的順序排列項目。目標可使用已綁定變數、常數及整數偏移。

## 輸入限制

來源路徑層數及指定常數須相符才參與映射。目標索引結果須為非負整數，僅能引用來源中已定義的變數。
