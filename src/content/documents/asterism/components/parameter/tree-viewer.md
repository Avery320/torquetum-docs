---
title: "Param Viewer"
description: "顯示 Data Tree 各分支路徑及項目數。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 200
inputs:
  - name: "Data tree"
    type: "Data Tree"
    description: "Data tree 的資料，保留 Data Tree 分支。"
    defaultValue: ""
outputs:
  - name: "Paths and counts"
    type: "Value List"
    description: "各分支的路徑及項目數文字清單。"
---

## 使用方式

接入 Data tree，元件以路徑和數量描述資料結構，並輸出對應的文字清單。用於核對 Flatten、Graft、Simplify 等操作後的分支。
