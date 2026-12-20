---
title: "Entwine"
description: "將各路輸入分別攤平，以輸入插槽索引建立獨立的分支。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 100
inputs:
  - name: "Tree 0"
    type: "Data Tree"
    description: "第一路輸入，接上後對應 {0;0}。"
  - name: "Tree 1"
    type: "Data Tree"
    description: "第二路輸入，接上後對應 {0;1}。接上最後一個插槽時會增加下一個。"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "每個已接線的插槽各有一條分支，分支內依原路徑順序收集項目。"
---

## 使用方式

Tree 0 接 `[A, B]`、Tree 2 接 `[C]` 時，輸出 `{0;0}` 與 `{0;2}`。插槽編號決定輸出路徑，拔掉中間的線也可按原編號找到不同資料流。

## 相關 Node

[Merge](merge.md)、[Flatten](flatten.md)、[Branch](branch.md)。
