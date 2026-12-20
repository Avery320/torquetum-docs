---
title: "Round"
description: "同時回傳最接近的整數、向下取整與向上取整。"
groupId: math
group: Math
groupOrder: 60
category: "Util"
order: 340
inputs:
  - name: "Number"
    type: "Number"
    description: "要取整的有限數值。"
    defaultValue: "0.5"
outputs:
  - name: "Nearest"
    type: "Number"
    description: "最接近的整數。中點取較大的整數。"
  - name: "Floor"
    type: "Number"
    description: "小於或等於輸入的最大整數。"
  - name: "Ceiling"
    type: "Number"
    description: "大於或等於輸入的最小整數。"
---

輸入 `−1.5` 時，Nearest 為 `−1`、Floor 為 `−2`、Ceiling 為 `−1`。小數位數可用 [Round To Decimals](round-to-decimals.md) 設定。
