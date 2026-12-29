---
title: "Value Tracker"
description: "按分支與項目追蹤逐次更新的數值，保留近期取樣。"
groupId: display
group: Display
groupOrder: 70
category: "Graphs"
order: 450
inputs:
  - name: "Values"
    type: "Data Tree"
    description: "資料項目，保留 Data Tree 分支。"
outputs:
  - name: "Samples"
    type: "Data Tree"
    description: "各輸入項目的近期時間與數值取樣。"
---

## 使用方式

接入會變化的數值，橫軸為節點開始追蹤後的經過秒數，縱軸為各項目值。每個項目保留最近 128 筆取樣，節點釋放後清除記錄。

## 輸入限制

時間來源為執行階段的經過時間，與 OLP 模擬時間軸各自管理。
