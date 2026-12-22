---
title: "Interval"
description: "立即輸出第一次 Tick，之後依時間間隔重複觸發。"
groupId: flow
group: Flow
groupOrder: 90
category: Time
order: 50
inputs:
  - name: "In"
    type: "Action"
    description: "接收上游 Flow 的執行訊號。"
  - name: "Interval (ms)"
    type: "Number"
    description: "每次 Tick 派發後等待的毫秒數，須大於 0。"
    defaultValue: "1000"
  - name: "Count"
    type: "Number"
    description: "選填。總 Tick 次數，須為正整數，留空則持續執行直到停止。"
outputs:
  - name: "Tick"
    type: "Action"
    description: "每次間隔（含第一次立即執行）發出的 Action。"
---

## 使用方式

從 Start 或其他 Action 接入 In，設定 Interval 與 Count。Interval 為 1000、Count 為 3 時會先觸發一次，再依序等待一秒並觸發其餘兩次。重新輸入 In 會重新啟動排程。Workcell Flow 使用共用虛擬時間，Pause 會凍結間隔計時。
