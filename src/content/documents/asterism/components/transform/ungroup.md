---
title: "Ungroup"
description: "輸出一個 Geometry Group 的直接成員，保留成員順序。"
groupId: transform
group: Transform
groupOrder: 55
category: "Group"
order: 130
inputs:
  - name: "Group"
    type: "Group"
    description: "要解構的正式 Geometry Group。"
outputs:
  - name: "Geometry"
    type: "Geometry List"
    description: "該 Group 的直接成員，不遞迴展開內層群組。"
---

## 使用方式

將 Group 輸出接入即可取回成員，支援 Preview 與 Bake。若成員仍是 Group，可再接一次 Ungroup。

## 輸入限制

只接受 Geometry Group，不會解構 Workspace 圖層階層，也不能用來 Flatten Data Tree。不同型別成員仍保留原型別，後續需接相容操作。

## 相關 Node

[Group](group.md)、[Geometry 參數](../parameter/geometry.md)。
