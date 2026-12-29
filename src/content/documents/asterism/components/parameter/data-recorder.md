---
title: "Data Recorder"
description: "將陸續取得的完整 Data Tree 累積成帶編號的歷史記錄。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 140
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

接入會隨求值變動的 Tree。每次取得新的輸入樹，元件加入一層記錄次序索引並累積舊資料，例如第一筆 {0;2} 進入歷史路徑 {0;0;2}。同一份未變更輸入不會重複追加。

## 輸入限制

記錄由目前節點執行環境持有，節點釋放時清除。
