---
title: "Bounds"
description: "取每個分支的最小值與最大值，建立包住該分支的數值區間。"
groupId: math
group: Math
groupOrder: 60
category: "Domain"
order: 220
inputs:
  - name: "Numbers"
    type: "Number List"
    description: "要計算範圍的有限數值。"
outputs:
  - name: "Domain"
    type: "Interval List"
    description: "每個有資料的分支輸出一個區間。"
---

`[7, 1, 4]` 的範圍是 `[1, 7]`。單一數值會產生兩端相同的區間，空分支保留原路徑。可將多值分支的結果接到 [Remap Numbers](remap.md) 的 Source。
