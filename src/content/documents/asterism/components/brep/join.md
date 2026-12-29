---
title: "BRep Join"
description: "依幾何容差縫合相接的面，輸出各連通 BRep 與閉合狀態。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 20
inputs:
  - name: "BReps"
    type: "Surface or BRep List"
    description: "原生 BRep 形體清單。"
  - name: "Tolerance"
    type: "Number"
    description: "幾何容差，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-07"
outputs:
  - name: "BReps"
    type: "BRep List"
    description: "原生 BRep 形體清單。"
  - name: "Closed"
    type: "Boolean List"
    description: "封閉狀態或封閉選項清單。"
---

## 使用方式

將多個 Surface 或 BRep 接入，設定縫合 Tolerance。各相接面會整理成連通形體；未相接的部分各自輸出。Closed 對應各輸出形體，可用以篩選封閉實體。

## 輸入限制

輸入面須能在容差範圍內形成相容拓撲，縫合不保證所有來源都能成為封閉實體。
