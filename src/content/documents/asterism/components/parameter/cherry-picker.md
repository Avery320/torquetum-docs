---
title: "Cherry Picker"
description: "從目前 Data Tree 的路徑及項目索引選出單一資料。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 110
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整的 Data Tree。"
outputs:
  - name: "Value"
    type: "Value"
    description: "求值後的資料值。"
controls:
  - name: "Tree item"
    type: "Select"
    description: "Tree item 的文字。"
    defaultValue: ""
---

## 使用方式

接入 Tree 後，Tree item 下拉選單會列出各分支路徑及項目索引。選擇所需項目即可輸出對應值。來源重新求解時依仍存在的相同路徑與索引取值。

## 輸入限制

若所選路徑或索引已不存在，Value 輸出 null。
