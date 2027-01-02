---
title: "Data Dam"
description: "暫存完整的輸入 Data Tree，直到手動或定時 Release 才更新輸出。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 130
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整的 Data Tree。"
  - name: "Interval (0 = manual)"
    type: "Number"
    description: "Interval (0 = manual) 的數值，至少 0。"
    defaultValue: "0"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "求值後的完整的 Data Tree。"
controls:
  - name: "Release"
    type: "Button"
    description: "立即釋出目前待發布的 Data Tree。"
---

## 使用方式

將 Tree 接入。Interval 為 0 時使用 Release 按鈕手動發布，大於 0 時按秒數等待後發布當前暫存資料。在發布之前，下游仍使用上次釋出的 Data Tree。重新開啟專案並 Run Asterism 後，Data Dam 依目前的輸入重新建立暫存狀態。

## 輸入限制

Interval 為非負秒數，不代表全域 Flow 或 Workcell 時間軸。
