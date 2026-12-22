---
title: "For Loop"
description: "依指定起點、終點及步距派發迭代 Action。"
groupId: flow
group: Flow
groupOrder: 90
category: Loops
order: 140
inputs:
  - name: "In"
    type: "Action"
    description: "接收上游 Flow 的執行訊號。"
  - name: "Start"
    type: "Number"
    description: "迭代起始值。"
    defaultValue: "0"
  - name: "End"
    type: "Number"
    description: "迭代終點，若步距恰好抵達則包含此值。"
    defaultValue: "10"
  - name: "Step"
    type: "Number"
    description: "非零的迭代步距。"
    defaultValue: "1"
outputs:
  - name: "Body"
    type: "Action"
    description: "每次迭代對應的 Action。"
  - name: "Done"
    type: "Action"
    description: "完成所有迭代的 Body 派發時發出。"
  - name: "Index"
    type: "Number"
    description: "迭代索引，從 0 開始。"
  - name: "Value"
    type: "Number"
    description: "當次觸發對應的數值。"
---

## 使用方式

將 Body 接到每次迭代的動作，使用 Index 與 Value 取得當次資料。Start 0、End 2、Step 1 會對 0、1、2 執行迭代。Done 表示迭代 Action 已派發。Workcell Playback 等延後完成的動作應透過各自的 Done 串接需要等待程序完成的流程。
