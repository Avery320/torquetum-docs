---
title: "Relay"
description: "在資料連線中繼傳完整 Data Tree 以整理 Canvas 接線。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 230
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

在只有一條既有連線的輸入 port 右鍵選擇 Insert Relay，系統會將 Relay 插至該連線中間；也可自行建立及接線。路徑、順序及內容保持原資料。
