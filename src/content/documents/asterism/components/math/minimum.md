---
title: "Minimum"
description: "回傳 A 與 B 中較小的數值。"
groupId: math
group: Math
groupOrder: 60
category: "Util"
order: 320
inputs:
  - name: "A"
    type: "Number"
    description: "第一個比較值。"
    defaultValue: "0"
  - name: "B"
    type: "Number"
    description: "第二個比較值。"
    defaultValue: "0"
outputs:
  - name: "Result"
    type: "Number"
    description: "兩數中的較小值。"
---

例如 A 為 `−3`、B 為 `5` 時，Result 為 `−3`。清單的最小值可由 [Bounds](bounds.md) 取得。
