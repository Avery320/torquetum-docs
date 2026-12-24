---
title: "Replace Paths"
description: "以指定新 Path 替換 Data Tree 中完全符合 Search 的分支路徑。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 130
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "待調整的完整 Data Tree。"
  - name: "Search"
    type: "Text"
    description: "欲替換的完整路徑，例如 {0;2}。"
    defaultValue: "{0}"
  - name: "Replace"
    type: "Text"
    description: "取代原路徑的新 Path，例如 {1;0}。"
    defaultValue: "{1}"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "替換指定路徑並合併碰撞分支後的 Data Tree。"
---

## 使用方式

將 Search 設為 `{0;2}`、Replace 設為 `{1;0}`，該分支的項目便移至新路徑。若 `{1;0}` 已存在，依原始分支順序合併資料。其餘分支維持路徑。

## 輸入限制

路徑需由非負整數及分號組成。Search 採完整路徑相符的方式，不使用萬用字元。

## 相關 Node

[Branch](branch.md)、[Shift Paths](shift-paths.md)、[Merge](merge.md)。
