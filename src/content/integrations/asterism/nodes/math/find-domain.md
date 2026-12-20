---
title: "Find Domain"
description: "找出第一個包含數值的區間，以及距離數值最近的區間。"
groupId: math
group: Math
groupOrder: 60
category: "Domain"
order: 110
inputs:
  - name: "Domains"
    type: "Interval List"
    description: "各分支要搜尋的區間清單。"
  - name: "Number"
    type: "Number"
    description: "要查找的數值。"
    defaultValue: "0.5"
  - name: "Strict"
    type: "Boolean"
    description: "開啟時，數值必須在區間內部才算命中。"
    defaultValue: "False"
outputs:
  - name: "Index"
    type: "Number"
    description: "首個命中區間的索引。索引從 0 開始，找不到時為 -1。"
  - name: "Neighbour"
    type: "Number"
    description: "最近區間的索引。距離相同時取第一個，空清單回傳 -1。"
---

清單 `[0, 2]`、`[2, 5]` 接上 `2` 時，預設命中第一段。開啟 Strict 後兩段都只在端點接觸，Index 為 `-1`。可用 [Divide Domain](divide-domain.md) 或 [Consecutive Domains](consecutive-domains.md) 建立區間清單。
