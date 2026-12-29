---
title: "Simplify Tree"
description: "移除所有 Data Tree 分支相同的路徑索引，縮短共同層級。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 110
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "待簡化的完整 Data Tree。"
  - name: "Front Only"
    type: "Boolean Tree"
    description: "啟用時只去除開頭連續相同的索引，關閉時檢查路徑中各個共同位置。全樹需一個布林值。"
    defaultValue: "false"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "移除共同索引後的 Data Tree。完全移除的路徑歸至根分支 {0}。"
---

## 使用方式

例如 `{2;0;8}` 與 `{2;1;8}`，Front Only 為 false 時，輸出 `{0}` 與 `{1}`。為 true 時，輸出 `{0;8}` 與 `{1;8}`。各分支的項目保持原有次序，相同結果路徑會合併。

資料 Input 與 Output 的右鍵選單也提供 Simplify，其行為與 Front Only 為 false 相同。可獨立啟用，也可在 Flatten 或 Graft 後套用。

## 輸入限制

空 Tree 會保留空結構。連線 Front Only 時需提供單一布林值。

## 相關 Node

[Shift Paths](shift-paths.md)、[Trim Tree](trim-tree.md)、[Flatten](flatten.md)。
