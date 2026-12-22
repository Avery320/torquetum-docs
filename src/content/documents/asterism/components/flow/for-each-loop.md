---
title: "For Each Loop"
description: "依 Data Tree 的分支及列表順序逐項派發 Action。"
groupId: flow
group: Flow
groupOrder: 90
category: Loops
order: 150
inputs:
  - name: "In"
    type: "Action"
    description: "接收上游 Flow 的執行訊號。"
  - name: "List"
    type: "Value Tree"
    description: "待逐項處理的列表或 Data Tree。"
outputs:
  - name: "Body"
    type: "Action"
    description: "每次迭代對應的 Action。"
  - name: "Done"
    type: "Action"
    description: "完成所有迭代的 Body 派發時發出。"
  - name: "Index"
    type: "Number"
    description: "目前 Data Tree 分支內的項目索引，從 0 開始。"
  - name: "Item"
    type: "Value"
    description: "本次迭代的資料項目。"
---

## 使用方式

將待遍歷資料接入 List，Body 會逐項觸發並保留原本的分支路徑。Done 表示所有迭代 Action 已派發。若 Body 啟動非同步 Workcell 動作，使用動作本身的 Done 安排需要等待完成的步驟。
