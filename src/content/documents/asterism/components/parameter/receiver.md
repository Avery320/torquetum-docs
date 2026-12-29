---
title: "Receiver"
description: "接收來源 Data Tree 並保持原始路徑及項目。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 220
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

在來源輸出端口右鍵使用 Create Receiver，或自行建立 Receiver 並接入 Tree。可用此節點整理輸出連線，接線資料會完整通過。
