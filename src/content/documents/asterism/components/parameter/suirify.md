---
title: "Suirify"
description: "簡化 Data Tree 路徑，特別處理單一分支的前導零層級。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 240
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整的 Data Tree。"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "求值後的完整的 Data Tree。"
---

## 使用方式

接入 Tree。多分支時採共用 Simplify 邏輯；若只有一個分支，移除前導零，全部為零時保留最後一層。例如 {0;0;4} 變為 {4}，{0;0} 變為 {0}。
