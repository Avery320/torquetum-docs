---
title: "Consecutive Domains"
description: "將每個分支的相鄰數值組成依輸入順序排列的區間。"
groupId: math
group: Math
groupOrder: 60
category: "Domain"
order: 210
inputs:
  - name: "Numbers"
    type: "Number List"
    description: "各分支的端點或累加增量。"
  - name: "Additive"
    type: "Boolean"
    description: "開啟時從 0 開始，將輸入依序加到前一個端點。"
    defaultValue: "false"
outputs:
  - name: "Domains"
    type: "Interval List"
    description: "依原順序組成的區間清單。"
---

輸入 `[4, 2, 8]` 會得到 `[4, 2]`、`[2, 8]`。開啟 Additive 後會得到 `[0, 4]`、`[4, 6]`、`[6, 14]`。可接上 [Find Domain](find-domain.md) 查找數值。
